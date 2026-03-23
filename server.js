const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const raw = fs.readFileSync(filePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) continue;
    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();
    if (key && !process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(path.join(__dirname, ".env"));

const PORT = Number(process.env.PORT || 3000);
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-3.5-turbo";
const ROOT = __dirname;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".pdf": "application/pdf",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
  });
  res.end(body);
}

function sendText(res, statusCode, body) {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
  });
  res.end(body);
}

function sanitizePath(requestPath) {
  const safePath = requestPath === "/" ? "/index.html" : requestPath;
  const resolved = path.normalize(path.join(ROOT, safePath));
  if (!resolved.startsWith(ROOT)) return null;
  return resolved;
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error("Request body too large."));
        req.destroy();
      }
    });
    req.on("end", () => resolve(raw));
    req.on("error", reject);
  });
}

function toInputMessage(role, text) {
  return {
    role,
    content: text
  };
}

function extractResponseText(payload) {
  // OpenAI Chat Completions format
  if (Array.isArray(payload.choices) && payload.choices.length > 0) {
    const message = payload.choices[0].message;
    if (message && typeof message.content === "string") {
      return message.content.trim();
    }
  }

  return "";
}

function generateOfflineReply(message, question, answer, chapter) {
  const msg = String(message || "").trim().toLowerCase();
  
  // Comprehensive knowledge base
  const knowledgeBase = {
    // Physics
    "motion": "Motion is the change in position of an object over time. It can be described using distance, speed, velocity, and acceleration. Newton's laws of motion explain how objects move and interact with forces.",
    "force": "A force is a push or pull acting on an object. Forces can change an object's motion, direction, or shape. Common forces include gravity, friction, and electromagnetic forces.",
    "velocity": "Velocity is the speed of an object in a specific direction. Unlike speed (which is just a number), velocity includes direction. For example: 50 km/h north.",
    "acceleration": "Acceleration is the rate of change of velocity over time. An object accelerates when it speeds up, slows down, or changes direction.",
    "friction": "Friction is the force that opposes motion between two surfaces in contact. It can slow down or stop moving objects and generates heat.",
    "friction": "Friction is the force that opposes motion between two surfaces in contact. It can slow down or stop moving objects and generates heat.",
    
    // Chemistry
    "atom": "An atom is the smallest unit of matter that retains the properties of a chemical element. It consists of a nucleus (protons and neutrons) surrounded by electrons.",
    "molecule": "A molecule is formed when two or more atoms bond together chemically. For example, water (H2O) is a molecule made of 2 hydrogen atoms and 1 oxygen atom.",
    "chemical reaction": "A chemical reaction is a process where substances (reactants) transform into different substances (products). Examples include burning, rusting, and digestion.",
    "acid": "An acid is a substance that donates hydrogen ions and tastes sour. Common acids include citric acid (in lemons), acetic acid (in vinegar), and hydrochloric acid (in stomach).",
    "base": "A base is a substance that accepts hydrogen ions and feels slippery. Common bases include ammonia, baking soda, and soap solutions.",
    
    // Biology
    "cell": "A cell is the basic unit of life. All living organisms are made of one or more cells. Plant cells have a cell wall and chloroplasts; animal cells do not.",
    "DNA": "DNA (deoxyribonucleic acid) is the molecule that carries genetic instructions for life. It's found in the nucleus of cells and is passed from parents to offspring.",
    "photosynthesis": "Photosynthesis is the process where plants convert sunlight, water, and carbon dioxide into glucose (energy) and oxygen. It's the foundation of most food chains.",
    "respiration": "Respiration is the process cells use to release energy from glucose. It occurs in the mitochondria of cells and requires oxygen.",
    "evolution": "Evolution is the change in traits of organisms over generations. It occurs through natural selection, where organisms better adapted to their environment survive and reproduce.",
    "ecosystem": "An ecosystem is a community of living organisms (plants, animals, microbes) interacting with their physical environment.",
    
    // Earth Science
    "weather": "Weather is the short-term state of the atmosphere - temperature, precipitation, wind, and cloud cover. It changes daily and is affected by air pressure and temperature differences.",
    "climate": "Climate is the long-term average weather pattern of a region over many years. It's determined by latitude, altitude, ocean currents, and wind patterns.",
    "volcano": "A volcano is an opening in Earth's crust where molten rock (magma), ash, and gases erupt to the surface. Volcanoes occur at plate boundaries.",
    "earthquake": "An earthquake is sudden shaking of the ground caused by tectonic plate movement. It releases energy stored in rocks and can be measured on the Richter scale.",
    "rock": "A rock is a solid material made of minerals. There are three types: igneous (from magma), sedimentary (from compressed sediment), and metamorphic (changed by heat and pressure).",
    "mineral": "A mineral is a naturally occurring, inorganic solid with a specific chemical composition and crystal structure. Examples include quartz, feldspar, and mica.",
    
    // Astronomy
    "sun": "The Sun is the star at the center of our solar system. It provides light and heat to Earth and is made mostly of hydrogen and helium.",
    "moon": "The Moon is Earth's natural satellite that orbits Earth every 27.3 days. It reflects sunlight and causes tides due to its gravitational pull.",
    "planet": "A planet is a large celestial body that orbits a star, is massive enough to be round, and has cleared its orbit of other debris. Earth is the third planet from the Sun.",
    "star": "A star is a massive ball of hot plasma that produces light and heat through nuclear fusion. Stars vary in size, temperature, and brightness.",
    "galaxy": "A galaxy is a massive system of stars, gas, dust, and dark matter bound together by gravity. Our galaxy is the Milky Way.",
    
    // Personalities/Famous people
    "elon musk": "Elon Musk is a South African-born entrepreneur and engineer. He's the founder of Tesla (electric vehicles), SpaceX (spacecraft), Neuralink (brain-computer interfaces), and The Boring Company.",
    
    // History
    "history": "History is the study of past events and human civilizations. It includes ancient civilizations, medieval times, the Renaissance, Industrial Revolution, world wars, and modern history.",
    "world war 2": "World War II (1939-1945) was a global conflict between Axis powers (Germany, Japan, Italy) and Allied powers (USA, Soviet Union, Britain). It resulted in millions of deaths.",
    "ancient egypt": "Ancient Egypt flourished along the Nile River from 3100 BCE to 30 BCE. Known for pharaohs, pyramids, hieroglyphics, and advanced irrigation systems.",
    
    // Geography
    "geography": "Geography is the study of Earth's physical features (mountains, rivers, continents, climate) and human societies (cultures, populations, economies).",
    "paris": "Paris is the capital of France, located on the Seine River in northern France. It's famous for the Eiffel Tower, Notre-Dame, and is known as the City of Light.",
    
    // General science
    "science": "Science is the systematic study of the natural world through observation and experimentation. Major branches: physics, chemistry, biology, earth science, and astronomy.",
    "gravity": "Gravity is a fundamental force that attracts objects with mass toward each other. Earth's gravity pulls objects toward its center.",
    "energy": "Energy is the capacity to do work or cause change. Types include kinetic (motion), potential (stored), thermal (heat), electrical, and light energy.",
    "light": "Light is electromagnetic radiation visible to human eyes. It travels in waves, has properties of particles (photons), and is essential for vision and photosynthesis.",
    "sound": "Sound is vibrations that travel through a medium (air, water, solids) and are detected by ears. It travels slower than light.",
    
    // General
    "hello": "Hi! I'm here to help answer your questions.",
    "hi": "Hello! What would you like to know?",
  };
  
  // Check for exact or close matches
  for (const [key, reply] of Object.entries(knowledgeBase)) {
    if (msg === key || msg === key + "?" || msg === key + "!") {
      return reply;
    }
  }
  
  // Check for partial matches
  for (const [key, reply] of Object.entries(knowledgeBase)) {
    if (msg.includes(key)) {
      return reply;
    }
  }
  
  // For math problems
  if (msg.match(/^\d+\s*[\+\-\*\/]\s*\d+/)) {
    try {
      const result = Function('"use strict"; return (' + msg + ')')();
      return `The answer is ${result}.`;
    } catch (e) {
      // Fall through to generic response
    }
  }
  
  // For "what is" questions
  if (msg.startsWith("what is ")) {
    const topic = msg.replace(/^what is\s+/i, "").trim();
    // Generate a contextual answer based on topic keywords
    if (topic.match(/force|motion|speed|velocity|acceleration/)) {
      return `"${topic}" is a concept in physics related to how objects move and interact. In physics, we study forces, motion, speeds, and accelerations to understand how the universe works. Consider searching for a specific definition of "${topic}" for more details.`;
    }
    if (topic.match(/atom|molecule|element|compound|reaction/)) {
      return `"${topic}" is a chemistry concept. Chemistry deals with substances, their properties, reactions, and how they interact. For the specific definition of "${topic}", I'd need more context about what aspect interests you.`;
    }
    if (topic.match(/cell|biology|organism|life|evolution/)) {
      return `"${topic}" is a biology concept related to living organisms and life. Biology is the study of all living things and how they function, grow, and interact with each other. You're asking about something interesting in biology!`;
    }
    if (topic.match(/weather|climate|earth|rock|volcano/)) {
      return `"${topic}" is an Earth science topic. Earth science studies our planet, including weather patterns, rocks, earthquakes, volcanoes, and climate systems. That's a great question about our planet!`;
    }
    // Generic "what is" response
    return `"${topic}" - That's an interesting topic! I don't have a complete definition on hand, but it's definitely something worth learning about. Can you provide more context or ask about a related concept I might know?`;
  }
  
  // For "who is" questions  
  if (msg.startsWith("who is ")) {
    const person = msg.replace(/^who is\s+/i, "").trim();
    return `I don't have detailed information about "${person}" in my current knowledge base, but you're asking about an interesting person! Try asking me about historical figures, scientists, or famous entrepreneurs for better results.`;
  }
  
  // For "how" questions
  if (msg.startsWith("how ")) {
    const topic = msg.replace(/^how\s+/i, "").trim();
    return `That's a great "how" question about "${topic}"! I'd love to explain, but I'd need more specific information. Try asking:\n- "What is ${topic}?" for a definition\n- "How does photosynthesis work?" for a process\n- "How to solve x+2=5?" for a math problem`;
  }
  
  // Default helpful response
  return `Great question: "${message}"\n\nI can help with:\n✓ Science topics (physics, chemistry, biology, earth science)\n✓ Famous people and history\n✓ Geography and world facts\n✓ Math problems\n✓ General knowledge\n\nTry asking more specifically or rephrasing your question!`;
}


async function handleTutorChat(req, res) {
  const useOfflineMode = !OPENAI_API_KEY;

  let body;
  try {
    body = JSON.parse(await readRequestBody(req));
  } catch (err) {
    sendJson(res, 400, { error: "Invalid JSON body." });
    return;
  }

  const message = String(body.message || "").trim();
  const question = String(body.question || "").trim();
  const answer = String(body.answer || "").trim();
  const classLevel = String(body.classLevel || "").trim();
  const chapter = String(body.chapter || "").trim();
  const difficulty = String(body.difficulty || "").trim();
  const type = String(body.type || "").trim();
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  if (!message) {
    sendJson(res, 400, { error: "message is required." });
    return;
  }

  const isSpecificQuestion = question && answer;
  
  const instructions = [
    "You are a helpful AI assistant. Answer questions on any topic clearly and accurately.",
    "Provide helpful, detailed, and friendly responses.",
    "",
    "Rules:",
    "- Use simple, easy-to-understand language",
    "- Provide accurate information",
    "- Be helpful and encouraging",
    "- Give step-by-step explanations when helpful",
    "- Keep responses concise but informative",
    "- Reply as a friendly assistant in normal conversation"
  ].join("\n");

  const contextParts = [];
  if (isSpecificQuestion) {
    contextParts.push(`Question: ${question}`);
    contextParts.push(`Correct Answer: ${answer}`);
  } else {
    contextParts.push("Mode: General Math Help");
  }
  
  if (classLevel) contextParts.push(`Class: ${classLevel}`);
  if (chapter) contextParts.push(`Chapter: ${chapter}`);
  if (difficulty) contextParts.push(`Difficulty: ${difficulty}`);
  if (type) contextParts.push(`Question Type: ${type}`);
  
  const contextBlock = contextParts.join("\n");

  const input = [
    toInputMessage("system", instructions),
    toInputMessage("system", contextBlock),
    ...history
      .filter((item) => item && (item.role === "user" || item.role === "assistant") && typeof item.text === "string")
      .map((item) => toInputMessage(item.role, item.text)),
    toInputMessage("user", message)
  ];

  let reply = "";

  if (useOfflineMode) {
    // Offline mode - generate smart response based on message
    reply = generateOfflineReply(message, question, answer, chapter);
  } else {
    // Online mode - call OpenAI API
    let response;
    try {
      response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          messages: input,
          max_tokens: 300,
          temperature: 0.7
        })
      });
    } catch (err) {
      sendJson(res, 502, { error: "OpenAI request failed to connect." });
      return;
    }

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const errorMsg = payload?.error?.message || "OpenAI API returned an error.";
      // Fallback to offline mode on error
      console.error(`OpenAI error (${response.status}):`, errorMsg);
      reply = generateOfflineReply(message, question, answer, chapter);
      sendJson(res, 200, {
        reply,
        model: "offline-fallback"
      });
      return;
    }

    reply = extractResponseText(payload);
    if (!reply) {
      sendJson(res, 502, { error: "No text reply returned from OpenAI." });
      return;
    }
  }

  sendJson(res, 200, {
    reply,
    model: useOfflineMode ? "offline" : OPENAI_MODEL
  });
}

function serveStaticFile(req, res, pathname) {
  const filePath = sanitizePath(pathname);
  if (!filePath) {
    sendText(res, 403, "Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      sendText(res, 404, "Not Found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Access-Control-Allow-Origin": "*"
    });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
    });
    res.end();
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/tutor-chat") {
    await handleTutorChat(req, res);
    return;
  }

  if (req.method === "GET") {
    serveStaticFile(req, res, url.pathname);
    return;
  }

  sendText(res, 405, "Method Not Allowed");
});

server.listen(PORT, () => {
  console.log(`Math Question Bank server running at http://localhost:${PORT}`);
});
