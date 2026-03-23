const QUESTION_BANK = [
  { id: "Q601", classLevel: 6, chapter: "Integers", difficulty: "Easy", type: "MCQ", question: "What is (-7)+12?", options: ["5", "-5", "19", "-19"], answer: "5", explanation: "Add 12 to -7.", tags: ["integers"] },
  { id: "Q602", classLevel: 6, chapter: "Fractions", difficulty: "Easy", type: "Short", question: "Simplify 18/24.", answer: "3/4", accepted: ["3/4", "0.75"], explanation: "Divide by 6.", tags: ["fractions"] },
  { id: "Q603", classLevel: 6, chapter: "Ratio and Proportion", difficulty: "Medium", type: "MCQ", question: "Ratio 3:2, boys=18. Girls?", options: ["10", "12", "14", "15"], answer: "12", explanation: "Scale by 6.", tags: ["ratio"] },
  { id: "Q604", classLevel: 6, chapter: "Mensuration", difficulty: "Easy", type: "Short", question: "Perimeter of rectangle 9 cm x 4 cm.", answer: "26", accepted: ["26", "26 cm"], explanation: "2(l+b)=26.", tags: ["perimeter"] },

  { id: "Q701", classLevel: 7, chapter: "Rational Numbers", difficulty: "Medium", type: "MCQ", question: "Which is rational?", options: ["sqrt(2)", "pi", "7/9", "sqrt(5)"], answer: "7/9", explanation: "p/q form.", tags: ["rational"] },
  { id: "Q702", classLevel: 7, chapter: "Algebraic Expressions", difficulty: "Easy", type: "Short", question: "Simplify 5x+3x-2x.", answer: "6x", accepted: ["6x"], explanation: "Combine like terms.", tags: ["algebra"] },
  { id: "Q703", classLevel: 7, chapter: "Simple Equations", difficulty: "Easy", type: "MCQ", question: "Solve x+9=14.", options: ["3", "4", "5", "6"], answer: "5", explanation: "Subtract 9.", tags: ["equation"] },
  { id: "Q704", classLevel: 7, chapter: "Comparing Quantities", difficulty: "Medium", type: "MCQ", question: "10% discount on Rs. 800 gives price:", options: ["Rs. 700", "Rs. 720", "Rs. 760", "Rs. 780"], answer: "Rs. 720", explanation: "800-80.", tags: ["percentage"] },

  { id: "Q801", classLevel: 8, chapter: "Linear Equations", difficulty: "Medium", type: "MCQ", question: "Solve 3x-5=16.", options: ["7", "5", "9", "6"], answer: "7", explanation: "3x=21.", tags: ["linear"] },
  { id: "Q802", classLevel: 8, chapter: "Exponents and Powers", difficulty: "Easy", type: "Short", question: "Evaluate 2^5.", answer: "32", accepted: ["32"], explanation: "2x2x2x2x2.", tags: ["exponents"] },
  { id: "Q803", classLevel: 8, chapter: "Quadrilaterals", difficulty: "Medium", type: "MCQ", question: "Sum of interior angles of quadrilateral:", options: ["180 degrees", "270 degrees", "360 degrees", "540 degrees"], answer: "360 degrees", explanation: "2 triangles.", tags: ["angles"] },
  { id: "Q804", classLevel: 8, chapter: "Data Handling", difficulty: "Medium", type: "Short", question: "Mean of 4,8,10,6,12.", answer: "8", accepted: ["8"], explanation: "40/5.", tags: ["mean"] },

  { id: "Q901", classLevel: 9, chapter: "Number Systems", difficulty: "Medium", type: "MCQ", question: "Which statement is true?", options: ["sqrt(2) is rational", "sqrt(2) is irrational", "pi is rational", "every decimal terminates"], answer: "sqrt(2) is irrational", explanation: "Cannot be p/q.", tags: ["irrational"] },
  { id: "Q902", classLevel: 9, chapter: "Polynomials", difficulty: "Easy", type: "Short", question: "p(x)=x^2-4. Find p(3).", answer: "5", accepted: ["5"], explanation: "9-4.", tags: ["polynomial"] },
  { id: "Q903", classLevel: 9, chapter: "Coordinate Geometry", difficulty: "Easy", type: "MCQ", question: "Point (0,-5) lies on:", options: ["x-axis", "y-axis", "origin", "first quadrant"], answer: "y-axis", explanation: "x=0.", tags: ["coordinate"] },
  { id: "Q904", classLevel: 9, chapter: "Probability", difficulty: "Medium", type: "MCQ", question: "Probability of head in one toss:", options: ["0", "1/4", "1/2", "1"], answer: "1/2", explanation: "1 favorable out of 2.", tags: ["probability"] },

  { id: "Q1001", classLevel: 10, chapter: "Quadratic Equations", difficulty: "Medium", type: "MCQ", question: "Roots of x^2-5x+6=0:", options: ["2 and 3", "-2 and -3", "1 and 6", "3 and 5"], answer: "2 and 3", explanation: "(x-2)(x-3)=0.", tags: ["quadratic"] },
  { id: "Q1002", classLevel: 10, chapter: "Arithmetic Progressions", difficulty: "Easy", type: "Short", question: "10th term of AP 3,7,11,...", answer: "39", accepted: ["39"], explanation: "a+(n-1)d.", tags: ["ap"] },
  { id: "Q1003", classLevel: 10, chapter: "Trigonometry", difficulty: "Medium", type: "MCQ", question: "sin 30 degrees is:", options: ["1", "1/2", "sqrt(3)/2", "0"], answer: "1/2", explanation: "Standard value.", tags: ["trigonometry"] },
  { id: "Q1004", classLevel: 10, chapter: "Statistics", difficulty: "Medium", type: "MCQ", question: "Mean of 5 numbers is 12, sum is:", options: ["17", "60", "48", "72"], answer: "60", explanation: "mean x count.", tags: ["statistics"] },

  { id: "Q605", classLevel: 6, chapter: "Whole Numbers", difficulty: "Easy", type: "MCQ", question: "What is the predecessor of 1000?", options: ["999", "1001", "990", "998"], answer: "999", explanation: "Predecessor means one less.", tags: ["whole numbers"] },
  { id: "Q606", classLevel: 6, chapter: "Decimals", difficulty: "Easy", type: "Short", question: "Write 7 tenths in decimal form.", answer: "0.7", accepted: ["0.7"], explanation: "Seven tenths means 7/10.", tags: ["decimals"] },
  { id: "Q607", classLevel: 6, chapter: "Data Handling", difficulty: "Medium", type: "MCQ", question: "The range of 4, 9, 12, 15 is:", options: ["9", "11", "15", "19"], answer: "11", explanation: "Range = largest - smallest = 15 - 4.", tags: ["data handling"] },
  { id: "Q608", classLevel: 6, chapter: "Algebra", difficulty: "Easy", type: "Short", question: "If x = 4, find x + 7.", answer: "11", accepted: ["11"], explanation: "Substitute x = 4.", tags: ["algebra"] },
  { id: "Q609", classLevel: 6, chapter: "Fractions", difficulty: "Medium", type: "MCQ", question: "Which fraction is equivalent to 1/2?", options: ["2/3", "3/6", "4/5", "5/8"], answer: "3/6", explanation: "Multiply numerator and denominator by 3.", tags: ["fractions"] },
  { id: "Q610", classLevel: 6, chapter: "Integers", difficulty: "Easy", type: "Short", question: "What is the additive inverse of -9?", answer: "9", accepted: ["9"], explanation: "The additive inverse gives sum 0.", tags: ["integers"] },
  { id: "Q611", classLevel: 6, chapter: "Mensuration", difficulty: "Medium", type: "MCQ", question: "Area of a rectangle of length 8 cm and breadth 5 cm is:", options: ["13 sq cm", "26 sq cm", "40 sq cm", "80 sq cm"], answer: "40 sq cm", explanation: "Area = l x b.", tags: ["mensuration"] },
  { id: "Q612", classLevel: 6, chapter: "Ratio and Proportion", difficulty: "Medium", type: "Short", question: "Simplify the ratio 18:24.", answer: "3:4", accepted: ["3:4"], explanation: "Divide both terms by 6.", tags: ["ratio"] },

  { id: "Q705", classLevel: 7, chapter: "Fractions and Decimals", difficulty: "Easy", type: "MCQ", question: "0.25 as a fraction is:", options: ["1/2", "1/4", "1/5", "2/5"], answer: "1/4", explanation: "0.25 = 25/100 = 1/4.", tags: ["fractions", "decimals"] },
  { id: "Q706", classLevel: 7, chapter: "Data Handling", difficulty: "Medium", type: "Short", question: "Find the mean of 6, 8, 10.", answer: "8", accepted: ["8"], explanation: "Mean = (6+8+10)/3.", tags: ["data handling"] },
  { id: "Q707", classLevel: 7, chapter: "Lines and Angles", difficulty: "Easy", type: "MCQ", question: "Complementary angles add up to:", options: ["45 degrees", "90 degrees", "180 degrees", "360 degrees"], answer: "90 degrees", explanation: "Complementary means total 90 degrees.", tags: ["angles"] },
  { id: "Q708", classLevel: 7, chapter: "Perimeter and Area", difficulty: "Medium", type: "Short", question: "Area of a square of side 9 cm.", answer: "81", accepted: ["81", "81 sq cm"], explanation: "Area = side x side.", tags: ["area"] },
  { id: "Q709", classLevel: 7, chapter: "Rational Numbers", difficulty: "Easy", type: "Short", question: "Write a rational number between 1 and 2.", answer: "3/2", accepted: ["3/2", "1.5"], explanation: "3/2 lies between 1 and 2.", tags: ["rational"] },
  { id: "Q710", classLevel: 7, chapter: "Simple Equations", difficulty: "Medium", type: "MCQ", question: "Solve 2x + 3 = 11.", options: ["2", "3", "4", "5"], answer: "4", explanation: "2x = 8, so x = 4.", tags: ["equation"] },
  { id: "Q711", classLevel: 7, chapter: "Algebraic Expressions", difficulty: "Medium", type: "Short", question: "Simplify 4a + 2a - a.", answer: "5a", accepted: ["5a"], explanation: "Combine like terms.", tags: ["algebra"] },
  { id: "Q712", classLevel: 7, chapter: "Comparing Quantities", difficulty: "Medium", type: "MCQ", question: "25% of 200 is:", options: ["25", "40", "50", "75"], answer: "50", explanation: "25/100 x 200 = 50.", tags: ["percentage"] },

  { id: "Q805", classLevel: 8, chapter: "Rational Numbers", difficulty: "Easy", type: "MCQ", question: "Which of these is a rational number?", options: ["sqrt(3)", "pi", "-5/8", "sqrt(10)"], answer: "-5/8", explanation: "A rational number can be written as p/q.", tags: ["rational"] },
  { id: "Q806", classLevel: 8, chapter: "Linear Equations", difficulty: "Easy", type: "Short", question: "Solve x + 12 = 20.", answer: "8", accepted: ["8"], explanation: "Subtract 12 from both sides.", tags: ["linear"] },
  { id: "Q807", classLevel: 8, chapter: "Mensuration", difficulty: "Medium", type: "MCQ", question: "Area of a rectangle with length 15 m and breadth 4 m is:", options: ["19 sq m", "30 sq m", "60 sq m", "64 sq m"], answer: "60 sq m", explanation: "Area = 15 x 4.", tags: ["mensuration"] },
  { id: "Q808", classLevel: 8, chapter: "Comparing Quantities", difficulty: "Medium", type: "Short", question: "Find 15% of 300.", answer: "45", accepted: ["45"], explanation: "15/100 x 300 = 45.", tags: ["percentage"] },
  { id: "Q809", classLevel: 8, chapter: "Factorisation", difficulty: "Medium", type: "MCQ", question: "Factorise x^2 + 5x.", options: ["x(x+5)", "x(x-5)", "(x+5)^2", "x^2(5x)"], answer: "x(x+5)", explanation: "Take common factor x.", tags: ["factorisation"] },
  { id: "Q810", classLevel: 8, chapter: "Data Handling", difficulty: "Easy", type: "MCQ", question: "Mean of 2, 4, 6, 8 is:", options: ["4", "5", "6", "8"], answer: "5", explanation: "(2+4+6+8)/4 = 5.", tags: ["mean"] },
  { id: "Q811", classLevel: 8, chapter: "Exponents and Powers", difficulty: "Medium", type: "Short", question: "Evaluate 3^4.", answer: "81", accepted: ["81"], explanation: "3 x 3 x 3 x 3 = 81.", tags: ["exponents"] },
  { id: "Q812", classLevel: 8, chapter: "Quadrilaterals", difficulty: "Easy", type: "Short", question: "How many sides does a quadrilateral have?", answer: "4", accepted: ["4"], explanation: "Quadrilateral means a 4-sided figure.", tags: ["quadrilateral"] },

  { id: "Q905", classLevel: 9, chapter: "Linear Equations in Two Variables", difficulty: "Medium", type: "MCQ", question: "Which of these is a linear equation in two variables?", options: ["x^2+y=5", "x+y=7", "xy=4", "x^2+y^2=9"], answer: "x+y=7", explanation: "The variables have power 1.", tags: ["linear equations"] },
  { id: "Q906", classLevel: 9, chapter: "Quadrilaterals", difficulty: "Easy", type: "Short", question: "Sum of interior angles of a quadrilateral.", answer: "360", accepted: ["360", "360 degrees"], explanation: "A quadrilateral can be divided into two triangles.", tags: ["quadrilateral"] },
  { id: "Q907", classLevel: 9, chapter: "Circles", difficulty: "Medium", type: "MCQ", question: "The longest chord of a circle is:", options: ["radius", "diameter", "arc", "tangent"], answer: "diameter", explanation: "The diameter is the longest chord.", tags: ["circles"] },
  { id: "Q908", classLevel: 9, chapter: "Statistics", difficulty: "Easy", type: "Short", question: "Mean of 10, 20, 30 is:", answer: "20", accepted: ["20"], explanation: "60/3 = 20.", tags: ["statistics"] },
  { id: "Q909", classLevel: 9, chapter: "Polynomials", difficulty: "Medium", type: "MCQ", question: "Degree of 7x^3 + 2x - 1 is:", options: ["1", "2", "3", "7"], answer: "3", explanation: "Highest power of x is 3.", tags: ["polynomial"] },
  { id: "Q910", classLevel: 9, chapter: "Number Systems", difficulty: "Easy", type: "Short", question: "Is 0 a rational number? Write yes or no.", answer: "yes", accepted: ["yes"], explanation: "0 = 0/1, so it is rational.", tags: ["rational"] },
  { id: "Q911", classLevel: 9, chapter: "Coordinate Geometry", difficulty: "Medium", type: "Short", question: "What is the x-coordinate of the point (4, -3)?", answer: "4", accepted: ["4"], explanation: "The first value is the x-coordinate.", tags: ["coordinate"] },
  { id: "Q912", classLevel: 9, chapter: "Triangles", difficulty: "Medium", type: "MCQ", question: "Sum of angles of a triangle is:", options: ["90 degrees", "180 degrees", "270 degrees", "360 degrees"], answer: "180 degrees", explanation: "Angle sum property of triangle.", tags: ["triangles"] },

  { id: "Q1005", classLevel: 10, chapter: "Real Numbers", difficulty: "Medium", type: "MCQ", question: "HCF of 18 and 24 is:", options: ["3", "6", "9", "12"], answer: "6", explanation: "Common factors are 1, 2, 3, 6.", tags: ["real numbers"] },
  { id: "Q1006", classLevel: 10, chapter: "Polynomials", difficulty: "Easy", type: "Short", question: "Find p(2) if p(x)=x^2+3.", answer: "7", accepted: ["7"], explanation: "2^2 + 3 = 7.", tags: ["polynomial"] },
  { id: "Q1007", classLevel: 10, chapter: "Pair of Linear Equations in Two Variables", difficulty: "Medium", type: "MCQ", question: "A pair of linear equations can have at most how many solutions?", options: ["0", "1", "2", "infinitely many"], answer: "infinitely many", explanation: "Depending on the lines, it may have 0, 1 or infinitely many; the maximum is infinitely many.", tags: ["linear equations"] },
  { id: "Q1008", classLevel: 10, chapter: "Probability", difficulty: "Easy", type: "Short", question: "Probability of getting a number less than 3 on a fair die.", answer: "1/3", accepted: ["1/3"], explanation: "Favorable outcomes are 1 and 2, so 2/6 = 1/3.", tags: ["probability"] },
  { id: "Q1009", classLevel: 10, chapter: "Statistics", difficulty: "Easy", type: "Short", question: "Median of 2, 5, 7, 9, 11 is:", answer: "7", accepted: ["7"], explanation: "The middle value is 7.", tags: ["statistics"] },
  { id: "Q1010", classLevel: 10, chapter: "Trigonometry", difficulty: "Medium", type: "MCQ", question: "cos 60 degrees is:", options: ["0", "1/2", "sqrt(3)/2", "1"], answer: "1/2", explanation: "Standard trigonometric value.", tags: ["trigonometry"] },
  { id: "Q1011", classLevel: 10, chapter: "Arithmetic Progressions", difficulty: "Medium", type: "MCQ", question: "Common difference of AP 11, 15, 19, 23 is:", options: ["2", "3", "4", "5"], answer: "4", explanation: "15 - 11 = 4.", tags: ["ap"] },
  { id: "Q1012", classLevel: 10, chapter: "Quadratic Equations", difficulty: "Easy", type: "Short", question: "Solve x^2 - 9 = 0. Write the positive root.", answer: "3", accepted: ["3"], explanation: "x^2 = 9, so x = ±3.", tags: ["quadratic"] },

  { id: "Q6H1", classLevel: 6, chapter: "Integers", difficulty: "Hard", type: "MCQ", question: "Evaluate: -14 + 9 - (-6) + (-11)", options: ["-10", "-8", "-12", "-14"], answer: "-10", explanation: "-14 + 9 + 6 - 11 = -10.", tags: ["integers", "hard"] },
  { id: "Q6H2", classLevel: 6, chapter: "Fractions", difficulty: "Hard", type: "MCQ", question: "Find: 3/4 + 5/8 - 1/2", options: ["7/8", "5/8", "9/8", "3/8"], answer: "7/8", explanation: "3/4 = 6/8, so 6/8 + 5/8 - 4/8 = 7/8.", tags: ["fractions", "hard"] },
  { id: "Q6H3", classLevel: 6, chapter: "Ratio and Proportion", difficulty: "Hard", type: "MCQ", question: "If 18 pens cost Rs. 270, what is the cost of 25 pens at the same rate?", options: ["Rs. 350", "Rs. 360", "Rs. 375", "Rs. 390"], answer: "Rs. 375", explanation: "Cost per pen = 270/18 = 15. For 25 pens: 25 x 15 = 375.", tags: ["ratio", "hard"] },
  { id: "Q6H4", classLevel: 6, chapter: "Mensuration", difficulty: "Hard", type: "MCQ", question: "Area of a rectangle is 192 sq cm and breadth is 12 cm. Length is:", options: ["14 cm", "16 cm", "18 cm", "20 cm"], answer: "16 cm", explanation: "Length = Area/Breadth = 192/12 = 16.", tags: ["mensuration", "hard"] },

  { id: "Q7H1", classLevel: 7, chapter: "Rational Numbers", difficulty: "Hard", type: "MCQ", question: "Which is greater?", options: ["-5/8", "-3/4", "Both equal", "Cannot compare"], answer: "-5/8", explanation: "-5/8 = -0.625 and -3/4 = -0.75, so -5/8 is greater.", tags: ["rational", "hard"] },
  { id: "Q7H2", classLevel: 7, chapter: "Algebraic Expressions", difficulty: "Hard", type: "MCQ", question: "Simplify: 2(3x - 4) - (x + 5)", options: ["5x - 13", "7x - 9", "5x - 3", "6x - 9"], answer: "5x - 13", explanation: "Expand: 6x - 8 - x - 5 = 5x - 13.", tags: ["algebra", "hard"] },
  { id: "Q7H3", classLevel: 7, chapter: "Simple Equations", difficulty: "Hard", type: "MCQ", question: "Solve: (x - 3)/2 = (x + 5)/4", options: ["11", "9", "7", "5"], answer: "11", explanation: "2(x - 3) = x + 5 => x = 11.", tags: ["equation", "hard"] },
  { id: "Q7H4", classLevel: 7, chapter: "Comparing Quantities", difficulty: "Hard", type: "MCQ", question: "A price rises by 20% and then falls by 20%. Net effect is:", options: ["No change", "4% increase", "4% decrease", "2% decrease"], answer: "4% decrease", explanation: "1.2 x 0.8 = 0.96, so 4% decrease.", tags: ["percentage", "hard"] },

  { id: "Q8H1", classLevel: 8, chapter: "Linear Equations", difficulty: "Hard", type: "MCQ", question: "Solve: 3(2x - 1) = x + 7", options: ["2", "3", "4", "5"], answer: "2", explanation: "6x - 3 = x + 7 => 5x = 10 => x = 2.", tags: ["linear", "hard"] },
  { id: "Q8H2", classLevel: 8, chapter: "Exponents and Powers", difficulty: "Hard", type: "MCQ", question: "Evaluate: (2^5 x 2^3)/2^4", options: ["8", "16", "32", "64"], answer: "16", explanation: "2^(5+3-4) = 2^4 = 16.", tags: ["exponents", "hard"] },
  { id: "Q8H3", classLevel: 8, chapter: "Quadrilaterals", difficulty: "Hard", type: "MCQ", question: "A parallelogram has one angle 68 degrees. Adjacent angle is:", options: ["68 degrees", "112 degrees", "122 degrees", "90 degrees"], answer: "112 degrees", explanation: "Adjacent angles in parallelogram are supplementary.", tags: ["quadrilateral", "hard"] },
  { id: "Q8H4", classLevel: 8, chapter: "Data Handling", difficulty: "Hard", type: "MCQ", question: "Mean of five numbers is 18. If four numbers are 12, 17, 19, 24, the fifth number is:", options: ["16", "18", "20", "22"], answer: "18", explanation: "Total = 5x18 = 90. Given sum = 72, so missing = 18.", tags: ["mean", "hard"] },

  { id: "Q9H1", classLevel: 9, chapter: "Number Systems", difficulty: "Hard", type: "MCQ", question: "Which is irrational?", options: ["0.125", "22/7", "sqrt(7)", "-3/5"], answer: "sqrt(7)", explanation: "sqrt(7) cannot be written as p/q.", tags: ["irrational", "hard"] },
  { id: "Q9H2", classLevel: 9, chapter: "Polynomials", difficulty: "Hard", type: "MCQ", question: "If p(x)=2x^2-3x+1, then p(2) is:", options: ["1", "2", "3", "5"], answer: "3", explanation: "2(4)-6+1=3.", tags: ["polynomial", "hard"] },
  { id: "Q9H3", classLevel: 9, chapter: "Coordinate Geometry", difficulty: "Hard", type: "MCQ", question: "Distance between (2,3) and (2,-5) is:", options: ["6", "7", "8", "9"], answer: "8", explanation: "Vertical distance = |3 - (-5)| = 8.", tags: ["coordinate", "hard"] },
  { id: "Q9H4", classLevel: 9, chapter: "Probability", difficulty: "Hard", type: "MCQ", question: "A bag has 4 red, 3 blue, 5 green balls. Probability of blue ball is:", options: ["1/3", "1/4", "3/12", "5/12"], answer: "1/4", explanation: "Blue = 3, total = 12, so 3/12 = 1/4.", tags: ["probability", "hard"] },

  { id: "Q10H1", classLevel: 10, chapter: "Quadratic Equations", difficulty: "Hard", type: "MCQ", question: "Discriminant of x^2 - 6x + 9 is:", options: ["0", "9", "36", "18"], answer: "0", explanation: "b^2 - 4ac = 36 - 36 = 0.", tags: ["quadratic", "hard"] },
  { id: "Q10H2", classLevel: 10, chapter: "Arithmetic Progressions", difficulty: "Hard", type: "MCQ", question: "Find n if nth term of AP 5,9,13,... is 53.", options: ["11", "12", "13", "14"], answer: "13", explanation: "a_n = 5 + (n-1)4 = 53 => n = 13.", tags: ["ap", "hard"] },
  { id: "Q10H3", classLevel: 10, chapter: "Trigonometry", difficulty: "Hard", type: "MCQ", question: "If tan theta = 3/4, then sin theta is:", options: ["3/5", "4/5", "5/3", "7/5"], answer: "3/5", explanation: "Take opposite=3, adjacent=4, hypotenuse=5.", tags: ["trigonometry", "hard"] },
  { id: "Q10H4", classLevel: 10, chapter: "Statistics", difficulty: "Hard", type: "MCQ", question: "Median of 3, 5, 7, 9, 11, 13 is:", options: ["7", "8", "9", "10"], answer: "8", explanation: "For even count, median is average of middle two: (7+9)/2=8.", tags: ["statistics", "hard"] }
];

const BOOK_CHAPTERS = {
  "6": ["Knowing Our Numbers", "Whole Numbers", "Playing with Numbers", "Basic Geometrical Ideas", "Understanding Elementary Shapes", "Integers", "Fractions", "Decimals", "Data Handling", "Mensuration", "Algebra", "Ratio and Proportion", "Symmetry", "Practical Geometry"],
  "7": ["Integers", "Fractions and Decimals", "Data Handling", "Simple Equations", "Lines and Angles", "Triangles and Their Properties", "Congruency of Triangles", "Comparing Quantities", "Rational Numbers", "Practical Geometry", "Perimeter and Area", "Algebraic Expressions", "Exponents and Powers", "Symmetry", "Visualising Solid Shapes"],
  "8": ["Rational Numbers", "Linear Equations in One Variable", "Understanding Quadrilaterals", "Data Handling", "Squares and Square Roots", "Cubes and Cube Roots", "Comparing Quantities", "Algebraic Expressions and Identities", "Mensuration", "Exponents and Powers", "Direct and Inverse Proportions", "Factorisation", "Introduction to Graphs", "Playing with Numbers"],
  "9": ["Number Systems", "Polynomials", "Coordinate Geometry", "Linear Equations in Two Variables", "Introduction to Euclid Geometry", "Lines and Angles", "Triangles", "Quadrilaterals", "Circles", "Herons Formula", "Surface Area and Volume", "Statistics"],
  "10": ["Real Numbers", "Polynomials", "Pair of Linear Equations in Two Variables", "Quadratic Equations", "Arithmetic Progressions", "Triangles", "Coordinate Geometry", "Trigonometry and Its Applications", "Circles", "Areas Related to Circles", "Surface Areas and Volumes", "Statistics", "Probability"]
};

const CHAPTER_ALIASES = {
  "8": {
    "Linear Equations in One Variable": ["Linear Equations"],
    "Understanding Quadrilaterals": ["Quadrilaterals"]
  },
  "10": {
    "Trigonometry and Its Applications": ["Trigonometry"]
  }
};

const OCR_CHAPTER_BANK = window.OCR_CHAPTER_BANK || {};
const OCR_MANUAL_BANK = {
  "6": {
    "Understanding Elementary Shapes": [
      "Name the type of angle if its measure is less than 90 degrees.",
      "How many sides and corners does a hexagon have?",
      "Which quadrilateral has exactly one pair of parallel sides?",
      "State one difference between a closed figure and an open figure.",
      "How many diagonals can be drawn in a quadrilateral?",
      "Name a shape that has all sides equal and all angles equal.",
      "Which instrument is used to measure an angle?",
      "Write one property of a circle."
    ]
  },
  "7": {
    "Lines and Angles": [
      "What is the sum of a linear pair of angles?",
      "If one angle of a linear pair is 65 degrees, find the other angle.",
      "State one property of vertically opposite angles.",
      "When a transversal cuts two parallel lines, which angles are equal?",
      "How many right angles are there in a complete angle?",
      "Classify an angle of 135 degrees.",
      "What is the complement of 28 degrees?",
      "What is the supplement of 112 degrees?"
    ]
  },
  "8": {
    "Data Handling": [
      "Find the mean of 12, 15, 18, 20 and 25.",
      "Find the median of 7, 9, 11, 13, 15 and 17.",
      "What is the probability of getting a head on a single toss of a coin?",
      "If a die is rolled once, what is the probability of getting an even number?",
      "Interpret a bar graph and identify the category with maximum frequency.",
      "Find the range of the data set 5, 9, 11, 13, 18.",
      "Write the mode of 4, 5, 5, 6, 7, 7, 7, 8.",
      "What is the total frequency if the class frequencies are 3, 5, 7 and 9?"
    ],
    "Cubes and Cube Roots": [
      "Find the cube of 7.",
      "Find the cube root of 343.",
      "Which of the following is a perfect cube: 216, 250 or 300?",
      "Find the smallest number by which 54 must be multiplied to make it a perfect cube.",
      "Write the prime factorisation of 512 and hence find its cube root.",
      "Evaluate 3 cubed plus 2 cubed.",
      "Find the cube root of 1000.",
      "How many digits are there in the cube of 25?"
    ]
  },
  "9": {
    "Triangles": [
      "State the angle sum property of a triangle.",
      "If two angles of a triangle are 45 degrees and 65 degrees, find the third angle.",
      "What is the exterior angle property of a triangle?",
      "Name the congruence rule used when three corresponding sides are equal.",
      "In an isosceles triangle, which angles are equal?",
      "What is the inequality property of a triangle?",
      "Draw a triangle with sides 5 cm, 6 cm and 7 cm.",
      "State one condition for two triangles to be congruent."
    ],
    "Herons Formula": [
      "Find the semi-perimeter of a triangle with sides 6 cm, 8 cm and 10 cm.",
      "Use Heron's formula to find the area of a triangle with sides 13 cm, 14 cm and 15 cm.",
      "Find the area of a triangular field whose sides are 5 m, 12 m and 13 m.",
      "What is the semi-perimeter of a triangle with sides a, b and c?",
      "Using Heron's formula, find the area of a triangle with sides 9 cm, 10 cm and 17 cm.",
      "State Heron's formula.",
      "Why is semi-perimeter needed in Heron's formula?",
      "Find the area of a triangle if s = 12 and sides are 5 cm, 7 cm and 12 cm."
    ],
    "Surface Area and Volume": [
      "Find the volume of a cube of side 5 cm.",
      "Find the curved surface area of a cylinder of radius 7 cm and height 10 cm.",
      "Find the total surface area of a cuboid of dimensions 8 cm, 5 cm and 4 cm.",
      "What is the formula for the volume of a cylinder?",
      "Find the volume of a sphere of radius 3 cm.",
      "Find the lateral surface area of a cone of radius 4 cm and slant height 9 cm.",
      "Which unit is used for volume?",
      "Find the total surface area of a cube of side 6 cm."
    ]
  }
};

const STORAGE_KEY = "math_bank_pro_state_v2";
const state = {
  selectedClass: "All",
  selectedChapter: "All",
  difficulty: "All",
  questionType: "All",
  search: "",
  bookmarkOnly: false,
  weakOnly: false,
  theme: "light",
  mode: "practice",
  currentIndex: 0,
  solvedIds: [],
  bookmarkedIds: [],
  bookmarkMeta: {},
  incorrectCounts: {},
  chapterIncorrectCounts: {},
  attempts: 0,
  correct: 0,
  lastStudyDate: null,
  streak: 0,
  focusMode: false,
  activity: [],
  tutorChatHistory: [],
  tutorChatQuestionId: null,
  draftAnswers: {},
  timerDuration: 1500,
  timerRemaining: 1500,
  timerRunning: false,
  sessionsCompleted: 0,
  quizBestScore: 0,
  quizLastScore: null,
  progressByScope: {},
  lastScopeKey: "",
  savedProgress: {
    classLevel: null,
    chapter: null,
    score: null,
    updatedAt: null
  },
  profile: {
    name: "",
    classLevel: "",
    age: "",
    photoDataUrl: ""
  }
};

const quizState = { questions: [], index: 0, score: 0, selected: null, locked: false };
let filteredQuestions = [];
let timerInterval = null;
let bookmarkSearchTerm = "";
let adaptiveHardFallback = false;
let tutorChatPending = false;
const profileCropState = {
  image: null,
  sourceDataUrl: "",
  baseScale: 1,
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
  dragging: false,
  dragStartX: 0,
  dragStartY: 0,
  startOffsetX: 0,
  startOffsetY: 0
};

const els = {
  classChips: document.getElementById("classChips"),
  chapterFilter: document.getElementById("chapterFilter"),
  difficultyFilter: document.getElementById("difficultyFilter"),
  typeFilter: document.getElementById("typeFilter"),
  searchInput: document.getElementById("searchInput"),
  bookmarkOnly: document.getElementById("bookmarkOnly"),
  weakOnly: document.getElementById("weakOnly"),
  clearFiltersBtn: document.getElementById("clearFiltersBtn"),
  randomQuestionBtn: document.getElementById("randomQuestionBtn"),
  chapterLibrary: document.getElementById("chapterLibrary"),
  chapterLibrarySummary: document.getElementById("chapterLibrarySummary"),
  practiceTab: document.getElementById("practiceTab"),
  quizTab: document.getElementById("quizTab"),
  practiceView: document.getElementById("practiceView"),
  quizView: document.getElementById("quizView"),
  questionCounter: document.getElementById("questionCounter"),
  activeFiltersLabel: document.getElementById("activeFiltersLabel"),
  questionText: document.getElementById("questionText"),
  metaClass: document.getElementById("metaClass"),
  metaChapter: document.getElementById("metaChapter"),
  metaDifficulty: document.getElementById("metaDifficulty"),
  metaType: document.getElementById("metaType"),
  mcqOptions: document.getElementById("mcqOptions"),
  shortAnswerWrap: document.getElementById("shortAnswerWrap"),
  shortAnswerInput: document.getElementById("shortAnswerInput"),
  feedbackBox: document.getElementById("feedbackBox"),
  solutionBox: document.getElementById("solutionBox"),
  aiExplainBox: document.getElementById("aiExplainBox"),
  checkAnswerBtn: document.getElementById("checkAnswerBtn"),
  aiExplainBtn: document.getElementById("aiExplainBtn"),
  showSolutionBtn: document.getElementById("showSolutionBtn"),
  markSolvedBtn: document.getElementById("markSolvedBtn"),
  bookmarkBtn: document.getElementById("bookmarkBtn"),
  prevQuestionBtn: document.getElementById("prevQuestionBtn"),
  nextQuestionBtn: document.getElementById("nextQuestionBtn"),
  statTotal: document.getElementById("statTotal"),
  statSolved: document.getElementById("statSolved"),
  statAccuracy: document.getElementById("statAccuracy"),
  statStreak: document.getElementById("statStreak"),
  syllabusPercent: document.getElementById("syllabusPercent"),
  syllabusFill: document.getElementById("syllabusFill"),
  savedScope: document.getElementById("savedScope"),
  savedScore: document.getElementById("savedScore"),
  savedUpdated: document.getElementById("savedUpdated"),
  ocrPreviewCount: document.getElementById("ocrPreviewCount"),
  ocrPreviewBox: document.getElementById("ocrPreviewBox"),
  bookmarkList: document.getElementById("bookmarkList"),
  bookmarkCount: document.getElementById("bookmarkCount"),
  clearBookmarksBtn: document.getElementById("clearBookmarksBtn"),
  bookmarkSearchInput: document.getElementById("bookmarkSearchInput"),
  weakTopicsDashboard: document.getElementById("weakTopicsDashboard"),
  recommendationList: document.getElementById("recommendationList"),
  activityList: document.getElementById("activityList"),
  quizSetup: document.getElementById("quizSetup"),
  quizSetupHint: document.getElementById("quizSetupHint"),
  quizPlay: document.getElementById("quizPlay"),
  quizResult: document.getElementById("quizResult"),
  quizLengthInput: document.getElementById("quizLengthInput"),
  startQuizBtn: document.getElementById("startQuizBtn"),
  quizProgress: document.getElementById("quizProgress"),
  quizQuestionText: document.getElementById("quizQuestionText"),
  quizOptions: document.getElementById("quizOptions"),
  quizFeedback: document.getElementById("quizFeedback"),
  quizSubmitBtn: document.getElementById("quizSubmitBtn"),
  quizNextBtn: document.getElementById("quizNextBtn"),
  quizScoreHeadline: document.getElementById("quizScoreHeadline"),
  quizSummary: document.getElementById("quizSummary"),
  playAgainBtn: document.getElementById("playAgainBtn"),
  timerDisplay: document.getElementById("timerDisplay"),
  timerStartBtn: document.getElementById("timerStartBtn"),
  timerPauseBtn: document.getElementById("timerPauseBtn"),
  timerResetBtn: document.getElementById("timerResetBtn"),
  timerPreset: document.getElementById("timerPreset"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  exportBtn: document.getElementById("exportBtn"),
  focusModeBtn: document.getElementById("focusModeBtn"),
  profilePreview: document.getElementById("profilePreview"),
  profileFallback: document.getElementById("profileFallback"),
  profileTitle: document.getElementById("profileTitle"),
  profileSubtitle: document.getElementById("profileSubtitle"),
  profilePhotoInput: document.getElementById("profilePhotoInput"),
  profileUploadBtn: document.getElementById("profileUploadBtn"),
  profileRemoveBtn: document.getElementById("profileRemoveBtn"),
  profileNameInput: document.getElementById("profileNameInput"),
  profileClassInput: document.getElementById("profileClassInput"),
  profileAgeInput: document.getElementById("profileAgeInput"),
  profileBadgeCount: document.getElementById("profileBadgeCount"),
  profileBadges: document.getElementById("profileBadges"),
  profileCropModal: document.getElementById("profileCropModal"),
  profileCropCanvas: document.getElementById("profileCropCanvas"),
  profileCropZoom: document.getElementById("profileCropZoom"),
  profileCropResetBtn: document.getElementById("profileCropResetBtn"),
  profileCropCancelBtn: document.getElementById("profileCropCancelBtn"),
  profileCropApplyBtn: document.getElementById("profileCropApplyBtn"),
  profileCropCloseBtn: document.getElementById("profileCropCloseBtn"),
  heroSummaryGreeting: document.getElementById("heroSummaryGreeting"),
  heroSummaryScope: document.getElementById("heroSummaryScope"),
  heroSolvedToday: document.getElementById("heroSolvedToday"),
  heroStreak: document.getElementById("heroStreak"),
  heroLastQuiz: document.getElementById("heroLastQuiz"),
  heroBestQuiz: document.getElementById("heroBestQuiz"),
  resumeStudyBtn: document.getElementById("resumeStudyBtn"),
  dailyChallengeClass: document.getElementById("dailyChallengeClass"),
  dailyChallengeChapter: document.getElementById("dailyChallengeChapter"),
  dailyChallengeText: document.getElementById("dailyChallengeText"),
  openDailyChallengeBtn: document.getElementById("openDailyChallengeBtn"),
  aiTutorTitle: document.getElementById("aiTutorTitle"),
  aiTutorMeta: document.getElementById("aiTutorMeta"),
  aiTutorQuestion: document.getElementById("aiTutorQuestion"),
  aiTutorSteps: document.getElementById("aiTutorSteps"),
  aiTutorUseCurrentBtn: document.getElementById("aiTutorUseCurrentBtn"),
  aiTutorChat: document.getElementById("aiTutorChat"),
  aiTutorInput: document.getElementById("aiTutorInput"),
  aiTutorSendBtn: document.getElementById("aiTutorSendBtn"),
  aiTutorClearChatBtn: document.getElementById("aiTutorClearChatBtn")
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("State save failed", err);
  }
}
function normalize(v) { return String(v || "").trim().toLowerCase().replace(/\s+/g, " "); }
function escapeHtml(v) { return String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;"); }
function isBookmarked(id) { return state.bookmarkedIds.includes(id); }
function isSolved(id) { return state.solvedIds.includes(id); }
function shuffle(arr) { const out = [...arr]; for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; }
function dateKey(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function todayKey() { return dateKey(new Date()); }
function yesterdayKey() { const d = new Date(); d.setDate(d.getDate() - 1); return dateKey(d); }
function scopeKey(classLevel, chapter) { return `${classLevel}::${chapter}`; }
function formatScopeLabel(classLevel, chapter) { return `Class ${classLevel} - ${chapter}`; }
function formatSavedDate(ts) { return ts ? new Date(ts).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "-"; }
function getProfileInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean).slice(0, 2);
  if (!parts.length) return "S";
  return parts.map((part) => part[0].toUpperCase()).join("");
}
function getTodayActivityCount(keyword) {
  return state.activity.filter((item) => dateKey(new Date(item.at)) === todayKey() && item.text.includes(keyword)).length;
}
function getDailyChallengeQuestion() {
  if (!QUESTION_BANK.length) return null;
  const seed = Number(todayKey().replaceAll("-", ""));
  return QUESTION_BANK[seed % QUESTION_BANK.length];
}
function getAchievementBadges() {
  const badges = [
    {
      id: "first-solve",
      label: "First Solve",
      icon: "S1",
      unlocked: state.solvedIds.length >= 1,
      hint: "Solve your first question."
    },
    {
      id: "chapter-runner",
      label: "Chapter Runner",
      icon: "C5",
      unlocked: state.solvedIds.length >= 5,
      hint: "Solve 5 questions."
    },
    {
      id: "streak-builder",
      label: "Streak Builder",
      icon: "D3",
      unlocked: Number(state.streak || 0) >= 3,
      hint: "Maintain a 3-day streak."
    },
    {
      id: "revision-keeper",
      label: "Revision Keeper",
      icon: "B3",
      unlocked: state.bookmarkedIds.length >= 3,
      hint: "Save 3 bookmarks."
    },
    {
      id: "quiz-ace",
      label: "Quiz Ace",
      icon: "Q80",
      unlocked: Number(state.quizBestScore || 0) >= 80,
      hint: "Score 80% in a quiz."
    },
    {
      id: "steady-learner",
      label: "Steady Learner",
      icon: "A10",
      unlocked: Number(state.attempts || 0) >= 10,
      hint: "Attempt 10 questions."
    }
  ];
  return badges;
}
function getChapterNamesForSelection(classLevel, chapter) {
  const aliases = (((CHAPTER_ALIASES[String(classLevel)] || {})[chapter]) || []);
  return [...new Set([chapter, ...aliases])];
}
function chapterMatches(classLevel, selectedChapter, questionChapter) {
  if (selectedChapter === "All") return true;
  return getChapterNamesForSelection(classLevel, selectedChapter).includes(questionChapter);
}

function getProgressScopeFromSelection() {
  if (state.selectedClass === "All" || state.selectedChapter === "All") return null;
  return { classLevel: state.selectedClass, chapter: state.selectedChapter };
}

function getOrCreateScopeProgress(classLevel, chapter) {
  const key = scopeKey(classLevel, chapter);
  if (!state.progressByScope[key]) {
    state.progressByScope[key] = {
      classLevel: String(classLevel),
      chapter,
      attempts: 0,
      correct: 0,
      lastScore: null,
      bestScore: null,
      lastVisitedAt: null
    };
  }
  return { key, entry: state.progressByScope[key] };
}

function updateSavedProgress(partial = {}) {
  const scope = getProgressScopeFromSelection();
  const current = state.savedProgress && typeof state.savedProgress === "object" ? state.savedProgress : {};
  state.savedProgress = {
    classLevel: partial.classLevel ?? scope?.classLevel ?? current.classLevel ?? null,
    chapter: partial.chapter ?? scope?.chapter ?? current.chapter ?? null,
    score: partial.score ?? current.score ?? null,
    updatedAt: partial.updatedAt ?? Date.now()
  };
}

function touchCurrentScope() {
  const scope = getProgressScopeFromSelection();
  if (!scope) return;
  const { key, entry } = getOrCreateScopeProgress(scope.classLevel, scope.chapter);
  entry.lastVisitedAt = Date.now();
  state.lastScopeKey = key;
  updateSavedProgress({ classLevel: scope.classLevel, chapter: scope.chapter, score: entry.lastScore ?? state.savedProgress?.score ?? null });
}

function pushActivity(text) {
  state.activity.unshift({ text, at: Date.now() });
  if (state.activity.length > 20) state.activity = state.activity.slice(0, 20);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) Object.assign(state, JSON.parse(raw));
  } catch (err) {
    console.warn("State load failed", err);
  }
  state.solvedIds = Array.isArray(state.solvedIds) ? state.solvedIds : [];
  state.bookmarkedIds = Array.isArray(state.bookmarkedIds) ? state.bookmarkedIds : [];
  state.bookmarkMeta = state.bookmarkMeta && typeof state.bookmarkMeta === "object" ? state.bookmarkMeta : {};
  state.activity = Array.isArray(state.activity) ? state.activity : [];
  state.tutorChatHistory = Array.isArray(state.tutorChatHistory) ? state.tutorChatHistory : [];
  state.tutorChatQuestionId = typeof state.tutorChatQuestionId === "string" ? state.tutorChatQuestionId : null;
  state.incorrectCounts = state.incorrectCounts && typeof state.incorrectCounts === "object" ? state.incorrectCounts : {};
  state.chapterIncorrectCounts = state.chapterIncorrectCounts && typeof state.chapterIncorrectCounts === "object" ? state.chapterIncorrectCounts : {};
  state.draftAnswers = state.draftAnswers && typeof state.draftAnswers === "object" ? state.draftAnswers : {};
  state.progressByScope = state.progressByScope && typeof state.progressByScope === "object" ? state.progressByScope : {};
  state.lastScopeKey = typeof state.lastScopeKey === "string" ? state.lastScopeKey : "";
  state.savedProgress = state.savedProgress && typeof state.savedProgress === "object"
    ? {
        classLevel: state.savedProgress.classLevel ?? null,
        chapter: state.savedProgress.chapter ?? null,
        score: typeof state.savedProgress.score === "number" ? state.savedProgress.score : null,
        updatedAt: state.savedProgress.updatedAt ?? null
      }
    : { classLevel: null, chapter: null, score: null, updatedAt: null };
  state.profile = state.profile && typeof state.profile === "object"
    ? {
        name: String(state.profile.name || "").slice(0, 60),
        classLevel: ["", "6", "7", "8", "9", "10"].includes(String(state.profile.classLevel || "")) ? String(state.profile.classLevel || "") : "",
        age: String(state.profile.age || "").replace(/[^\d]/g, "").slice(0, 2),
        photoDataUrl: typeof state.profile.photoDataUrl === "string" ? state.profile.photoDataUrl : ""
      }
    : { name: "", classLevel: "", age: "", photoDataUrl: "" };
  state.theme = state.theme === "dark" || state.theme === "light"
    ? state.theme
    : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  state.timerDuration = Number(state.timerDuration) > 0 ? Number(state.timerDuration) : 1500;
  state.timerRemaining = Number(state.timerRemaining) >= 0 ? Number(state.timerRemaining) : state.timerDuration;
  state.timerRunning = false;
}

function maintainStreak() {
  const today = todayKey();
  if (state.lastStudyDate === today) return;
  state.streak = state.lastStudyDate === yesterdayKey() ? Number(state.streak || 0) + 1 : 1;
  state.lastStudyDate = today;
  pushActivity("Opened app and continued study streak.");
}

function classValues() {
  return [...new Set(QUESTION_BANK.map((q) => String(q.classLevel)))].sort((a, b) => Number(a) - Number(b));
}

function renderClassChips() {
  const vals = ["All", ...classValues()];
  els.classChips.innerHTML = vals.map((val) => {
    const active = val === state.selectedClass ? "active" : "";
    const label = val === "All" ? "All" : `Class ${val}`;
    return `<button class="chip ${active}" type="button" data-class="${val}">${label}</button>`;
  }).join("");
}

function renderChapterOptions() {
  const src = state.selectedClass === "All" ? QUESTION_BANK : QUESTION_BANK.filter((q) => String(q.classLevel) === state.selectedClass);
  const bookChapters = state.selectedClass === "All" ? [] : (BOOK_CHAPTERS[state.selectedClass] || []);
  const options = ["All", ...new Set([...bookChapters, ...src.map((q) => q.chapter)])];
  if (!options.includes(state.selectedChapter)) state.selectedChapter = "All";
  els.chapterFilter.innerHTML = options.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  els.chapterFilter.value = state.selectedChapter;
}

function questionCountForChapter(classLevel, chapter) {
  return QUESTION_BANK.filter((q) => String(q.classLevel) === String(classLevel) && chapterMatches(classLevel, chapter, q.chapter)).length;
}

function getOcrClassBank(classLevel) {
  return {
    ...(OCR_MANUAL_BANK[String(classLevel)] || {}),
    ...(OCR_CHAPTER_BANK[String(classLevel)] || {})
  };
}

function findOcrChapterKey(classLevel, chapter) {
  const classBank = getOcrClassBank(classLevel);
  const keys = Object.keys(classBank);
  const chapterNames = getChapterNamesForSelection(classLevel, chapter).map((name) => normalize(name));

  const exactMatch = keys.find((key) => chapterNames.includes(normalize(key)));
  if (exactMatch) return exactMatch;

  return keys.find((key) => {
    const normalizedKey = normalize(key);
    return chapterNames.some((name) => normalizedKey.includes(name) || name.includes(normalizedKey));
  }) || null;
}

function getOcrChapterCount(classLevel, chapter) {
  const key = findOcrChapterKey(classLevel, chapter);
  if (!key) return 0;
  return ((getOcrClassBank(classLevel)[key]) || []).length;
}

function getOcrChapterItems() {
  if (state.selectedClass === "All" || state.selectedChapter === "All") return [];
  const query = normalize(state.search);
  const classBank = getOcrClassBank(state.selectedClass);
  const matchedKey = findOcrChapterKey(state.selectedClass, state.selectedChapter);
  const items = matchedKey ? (classBank[matchedKey] || []) : [];
  return items.filter((item) => !query || normalize(item).includes(query));
}

function getActivePracticeItems() {
  return filteredQuestions;
}

function renderChapterLibrary() {
  if (!els.chapterLibrary || !els.chapterLibrarySummary) return;
  if (state.selectedClass === "All") {
    els.chapterLibrarySummary.textContent = "Select one class";
    els.chapterLibrary.innerHTML = "<p class=\"library-empty\">Choose a class to see imported chapter names from the PDFs.</p>";
    return;
  }

  const chapters = BOOK_CHAPTERS[state.selectedClass] || [];
  const available = chapters.filter((chapter) => {
    const structuredCount = questionCountForChapter(state.selectedClass, chapter);
    const ocrCount = getOcrChapterCount(state.selectedClass, chapter);
    return structuredCount > 0 || ocrCount > 0;
  }).length;
  els.chapterLibrarySummary.textContent = `${available}/${chapters.length} with questions`;

  els.chapterLibrary.innerHTML = chapters.map((chapter) => {
    const structuredCount = questionCountForChapter(state.selectedClass, chapter);
    const ocrCount = getOcrChapterCount(state.selectedClass, chapter);
    const count = structuredCount + ocrCount;
    const active = state.selectedChapter === chapter ? "active" : "";
    const disabled = count === 0 ? "disabled" : "";
    return `<button class="chapter-pill ${active}" type="button" data-library-chapter="${escapeHtml(chapter)}" ${disabled}>${escapeHtml(chapter)} <span>${count}</span></button>`;
  }).join("");
}

function getFilteredQuestions() {
  const query = normalize(state.search);
  const baseMatches = QUESTION_BANK.filter((q) => {
    const chapterKey = `Class ${q.classLevel} - ${q.chapter}`;
    if (state.selectedClass !== "All" && String(q.classLevel) !== state.selectedClass) return false;
    if (state.selectedChapter !== "All" && !chapterMatches(q.classLevel, state.selectedChapter, q.chapter)) return false;
    if (state.questionType !== "All" && q.type !== state.questionType) return false;
    if (state.bookmarkOnly && !isBookmarked(q.id)) return false;
    if (state.weakOnly && !(state.chapterIncorrectCounts[chapterKey] >= 1)) return false;
    if (!query) return true;
    const bag = normalize(`${q.question} ${q.chapter} ${(q.tags || []).join(" ")} ${q.explanation}`);
    return bag.includes(query);
  });

  adaptiveHardFallback = false;

  if (state.difficulty === "All") {
    return baseMatches;
  }

  if (state.difficulty !== "Hard") {
    return baseMatches.filter((q) => q.difficulty === state.difficulty);
  }

  const hardMatches = baseMatches.filter((q) => q.difficulty === "Hard");
  if (hardMatches.length) {
    return hardMatches;
  }

  adaptiveHardFallback = baseMatches.length > 0;
  if (!baseMatches.length) {
    return [];
  }

  const mediumMatches = baseMatches.filter((q) => q.difficulty === "Medium");
  return mediumMatches.length ? mediumMatches : baseMatches;
}

function clearFeedback() {
  els.feedbackBox.textContent = "";
  els.feedbackBox.className = "feedback hidden";
  els.solutionBox.textContent = "";
  els.solutionBox.className = "solution hidden";
  els.aiExplainBox.textContent = "";
  els.aiExplainBox.className = "ai-explain hidden";
}

function getTopicHint(q) {
  const tag = normalize((q.tags || [q.chapter])[0]);
  const hints = {
    integers: "Watch the sign of each number before combining.",
    fractions: "Make the form simple before comparing or adding.",
    ratio: "Keep both parts in the same scale.",
    perimeter: "Add all sides, not just two values.",
    mensuration: "Use the formula that matches the shape first.",
    algebra: "Combine only like terms.",
    equation: "Undo operations step by step.",
    percentage: "Convert the percent into a fraction over 100.",
    probability: "Use favorable outcomes divided by total outcomes.",
    mean: "Add all values, then divide by how many values there are.",
    exponents: "Apply exponent rules before simplifying.",
    quadrilateral: "Use the standard angle or side property of the shape.",
    trigonometry: "Recall the standard value or the right-triangle ratio.",
    statistics: "Pick the correct measure: mean, median, or mode.",
    polynomial: "Substitute carefully and simplify in order.",
    coordinate: "Read the ordered pair in x, y order.",
    rational: "Check whether the number can be written as p/q.",
    quadratic: "Rearrange first, then factor or compare with standard form."
  };
  return hints[tag] || `Use the main rule of ${q.chapter} and simplify carefully.`;
}

function buildAiExplanation(q, options = {}) {
  const status = options.ok === true
    ? "You are correct."
    : options.ok === false
      ? "Your answer needs correction."
      : "Here is the quick idea.";
  const answerLine = options.includeAnswer === false ? "" : ` Correct answer: ${q.answer}.`;
  const explainLine = q.explanation ? ` Reason: ${q.explanation}` : "";
  const tipLine = ` Tip: ${getTopicHint(q)}`;
  return `${status}${answerLine}${explainLine}${tipLine}`.trim();
}

function showAiExplanation(q, options = {}) {
  if (!q || !els.aiExplainBox) return;
  els.aiExplainBox.textContent = buildAiExplanation(q, options);
  els.aiExplainBox.className = "ai-explain";
}

function buildTutorSteps(q) {
  if (!q) return [];
  const answerText = String(q.answer || "").trim();
  const reason = String(q.explanation || "").trim();
  const topicHint = getTopicHint(q);

  const steps = [
    "Read the question carefully and identify what value you need to find.",
    `Use the main idea for this topic: ${topicHint}`
  ];

  if (reason) {
    steps.push(`Work it out step-by-step: ${reason}`);
  } else {
    steps.push("Now solve the math carefully one small step at a time.");
  }

  if (q.type === "MCQ") {
    steps.push(`Compare your result with the options and choose ${answerText}.`);
  } else {
    steps.push(`Write the final answer as ${answerText}.`);
  }

  return steps;
}

function buildTutorChatReply(message, q) {
  const prompt = normalize(message);
  if (prompt.includes("good marks") || prompt.includes("score good") || prompt.includes("score better") || prompt.includes("improve in maths") || prompt.includes("improve in math")) {
    return "To get good marks in maths:\n1. Practice every day, even for 20 to 30 minutes.\n2. Learn each formula and concept clearly.\n3. Solve examples first, then do questions on your own.\n4. Check your mistakes and write them in a small notebook.\n5. Revise weak chapters again before tests.\n6. In exams, start with the questions you know best.";
  }

  if (prompt.includes("study plan") || prompt.includes("how to study") || prompt.includes("how should i study")) {
    return "A simple maths study plan is:\n1. Read one topic.\n2. Understand the rule or formula.\n3. Solve 3 to 5 easy questions.\n4. Solve 5 to 10 mixed questions.\n5. Check mistakes.\n6. Revise the same topic the next day.";
  }

  if (prompt.includes("afraid") || prompt.includes("fear") || prompt.includes("scared") || prompt.includes("weak in maths")) {
    return "If maths feels hard, start small.\n1. Do one easy question first.\n2. Break big problems into small steps.\n3. Practice the same type of question more than once.\n4. Do not leave mistakes without checking why they happened.\n5. Improve one chapter at a time.";
  }

  if (prompt.includes("revision") || prompt.includes("revise")) {
    return "For maths revision:\n1. Revise formulas first.\n2. Solve 4 to 5 questions from each chapter.\n3. Redo previously wrong questions.\n4. Practice one short quiz.\n5. Spend more time on weak topics.";
  }

  if (!q) {
    // No specific question - general math help
    if (prompt.includes("triangle") || prompt.includes("circle") || prompt.includes("square") || prompt.includes("rectangle") || prompt.includes("polygon")) {
      return "Great question about geometry! Please ask specifically:\n• What is the perimeter/area?\n• What are the properties?\n• How do I calculate something?\n• Send your exact question and I'll explain step by step.";
    }
    
    if (prompt.includes("algebra") || prompt.includes("equation") || prompt.includes("variable") || prompt.includes("solve")) {
      return "For algebra problems:\n1. Read the problem carefully\n2. Write down what you know\n3. Find what you need to find\n4. Use the correct formula or rule\n5. Solve step by step\n\nCan you share your specific problem?";
    }
    
    if (prompt.includes("sin") || prompt.includes("cos") || prompt.includes("tan") || prompt.includes("trigonometry")) {
      return "For trigonometry:\n• sin = opposite/hypotenuse\n• cos = adjacent/hypotenuse\n• tan = opposite/adjacent\n\nShare your question and I'll help you solve it!";
    }
    
    if (prompt.includes("fraction") || prompt.includes("decimal")) {
      return "For fractions and decimals:\n1. Find the common denominator first\n2. Then add, subtract, multiply, or divide\n3. Simplify the final answer\n\nShare your specific question!";
    }
    
    return "You can ask me anything about maths! Some examples:\n• 'What is the formula for area of a circle?'\n• 'How do I solve quadratic equations?'\n• 'Explain fractions'\n• Send me a specific question or concept and I'll explain it clearly.";
  }

  if (prompt === "hi" || prompt === "hello" || prompt === "hey") {
    return `Hello. I can help with this ${q.chapter} question. Ask for a hint, steps, formula, or the final answer.`;
  }

  if (prompt.includes("i dont understand") || prompt.includes("don't understand") || prompt.includes("confused")) {
    return `No problem. Let us make it simple.\n1. First see what the question is asking.\n2. Then use this idea: ${getTopicHint(q)}\n3. After that, ${q.explanation || "solve one step at a time."}\n4. Final answer: ${q.answer}`;
  }

  if (prompt.includes("hint")) {
    return `Hint:\n1. Focus on what the question is asking.\n2. Use this topic idea: ${getTopicHint(q)}\n3. Then do one small step at a time.`;
  }

  if (prompt.includes("formula")) {
    return `Use the topic rule first: ${getTopicHint(q)}\nThen apply it carefully to this question.`;
  }

  if (prompt.includes("answer") || prompt.includes("correct")) {
    return `Correct answer: ${q.answer}\nStep 1: Read the question carefully.\nStep 2: ${q.explanation || getTopicHint(q)}\nStep 3: Write the final answer clearly.`;
  }

  if (prompt.includes("why") || prompt.includes("how") || prompt.includes("explain") || prompt.includes("solve")) {
    return buildTutorSteps(q)
      .map((step, index) => `${index + 1}. ${step}`)
      .join("\n");
  }

  return `I will explain this question simply.\n1. Understand what value you need.\n2. ${getTopicHint(q)}\n3. ${q.explanation || "Solve carefully in small steps."}\n4. Final answer: ${q.answer}`;
}

function buildTutorFallbackReply(message, q, errorMessage = "") {
  const baseReply = buildTutorChatReply(message, q);
  if (!errorMessage) {
    return `${baseReply}\n\n(Local tutor mode)`;
  }
  return `${baseReply}\n\n(Local tutor mode because live AI is not available right now.)`;
}

function ensureTutorChatForQuestion(q) {
  const nextId = q?.id || null;
  if (state.tutorChatQuestionId === nextId) return;
  state.tutorChatQuestionId = nextId;
  if (!q) {
    state.tutorChatHistory = [
      {
        role: "assistant",
        text: "Hi! 👋 I'm your AI assistant. I can help with anything you'd like to know - math, science, history, trivia, or any other topic. What would you like to ask?",
        at: Date.now()
      }
    ];
    return;
  }
  state.tutorChatHistory = [
    {
      role: "assistant",
      text: `Ask me about this ${q.chapter} question. I can give hints, formulas, steps, or the final answer.`,
      at: Date.now()
    }
  ];
}

function renderTutorChat() {
  if (!els.aiTutorChat) return;
  if (!state.tutorChatHistory.length) {
    els.aiTutorChat.innerHTML = "<p class=\"hero-tutor-empty\">Start a chat with the tutor.</p>";
    return;
  }
  els.aiTutorChat.innerHTML = state.tutorChatHistory.map((item) => `
    <article class="hero-chat-bubble hero-chat-bubble--${item.role}">
      <span class="hero-chat-role">${item.role === "assistant" ? "Tutor" : "You"}</span>
      <p>${escapeHtml(item.text).replace(/\n/g, "<br />")}</p>
    </article>
  `).join("");
  els.aiTutorChat.scrollTop = els.aiTutorChat.scrollHeight;
}

function getTutorApiUrl() {
  if (window.location.protocol === "file:") {
    return "http://localhost:3001/api/tutor-chat";
  }
  return "/api/tutor-chat";
}

function getTutorSetupMessage(errorMessage = "") {
  if (window.location.protocol === "file:") {
    return "Open the app through http://localhost:3000, not by double-clicking index.html.";
  }
  if (String(errorMessage).includes("OPENAI_API_KEY")) {
    return "Create a .env file from .env.example and add your OPENAI_API_KEY.";
  }
  return "Start the local server with `node server.js` and make sure Node.js is installed.";
}

function setTutorChatPending(pending) {
  tutorChatPending = pending;
  if (els.aiTutorSendBtn) els.aiTutorSendBtn.disabled = pending;
  if (els.aiTutorInput) els.aiTutorInput.disabled = pending;
  if (els.aiTutorClearChatBtn) els.aiTutorClearChatBtn.disabled = pending;
}

async function fetchTutorReply(message, q) {
  const history = state.tutorChatHistory
    .filter((item) => item.role === "user" || item.role === "assistant")
    .slice(-8)
    .map(({ role, text }) => ({ role, text }));

  const response = await fetch(getTutorApiUrl(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message,
      question: q?.question || "",
      answer: q?.answer || "",
      classLevel: q?.classLevel || "",
      chapter: q?.chapter || "",
      difficulty: q?.difficulty || "",
      type: q?.type || "",
      history
    })
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "AI tutor request failed.");
  }
  return String(data.reply || "").trim();
}

function renderAiTutorCard(forceCurrent = false) {
  if (!els.aiTutorSteps) return;
  const q = forceCurrent ? currentQuestion() : currentQuestion();
  
  // Only auto-load daily challenge if we've specifically selected a question
  if (!q && !forceCurrent) {
    // General conversation mode
    ensureTutorChatForQuestion(null);
    els.aiTutorTitle.textContent = "AI Assistant - Ask Anything";
    els.aiTutorMeta.textContent = "Ask me about any topic - math, science, history, trivia, or anything else!";
    els.aiTutorQuestion.textContent = "Topic: General Questions";
    els.aiTutorSteps.innerHTML = `
      <div class="hero-tutor-prompts">
        <p>You can ask about:</p>
        <ul style="margin: 8px 0; padding-left: 20px;">
          <li>Any academic subject</li>
          <li>General knowledge & trivia</li>
          <li>How to do things</li>
          <li>Explanations of concepts</li>
        </ul>
      </div>
    `;
    renderTutorChat();
    return;
  }
  
  ensureTutorChatForQuestion(q);

  if (!q) {
    els.aiTutorTitle.textContent = "Step-by-step help";
    els.aiTutorMeta.textContent = "The tutor explains the current practice question in simple steps.";
    els.aiTutorQuestion.textContent = "Question: Select a practice question to start learning with the tutor.";
    els.aiTutorSteps.innerHTML = "<p class=\"hero-tutor-empty\">Simple steps will appear here.</p>";
    renderTutorChat();
    return;
  }

  els.aiTutorTitle.textContent = `${q.chapter} Tutor`;
  els.aiTutorMeta.textContent = `Class ${q.classLevel} | ${q.type} | ${q.difficulty}`;
  els.aiTutorQuestion.textContent = `Question: ${q.question}`;
  els.aiTutorSteps.innerHTML = `
    <ol>
      ${buildTutorSteps(q).map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
    </ol>
    <p class="hero-tutor-answer"><strong>Correct Answer:</strong> ${escapeHtml(q.answer)}</p>
  `;
  renderTutorChat();
}

function currentQuestion() {
  const items = getActivePracticeItems();
  if (!items.length) return null;
  return items[state.currentIndex] || items[0];
}

function renderPractice() {
  const q = currentQuestion();
  const activeItems = getActivePracticeItems();
  const summary = [state.selectedClass === "All" ? "All classes" : `Class ${state.selectedClass}`];
  if (state.selectedChapter !== "All") summary.push(state.selectedChapter);
  if (state.difficulty !== "All") summary.push(state.difficulty);
  if (state.questionType !== "All") summary.push(state.questionType);
  const adaptiveLabel = adaptiveHardFallback ? " | Adaptive Hard active" : "";
  els.activeFiltersLabel.textContent = `Showing ${activeItems.length} questions | ${summary.join(" | ")}${adaptiveLabel}`;

  if (!q) {
    els.questionCounter.textContent = "Question 0 of 0";
    const hasOcrItems = getOcrChapterItems().length > 0;
    els.questionText.textContent = hasOcrItems
      ? "No structured practice questions match this chapter. Check the OCR Question Preview section below."
      : "No questions match these filters.";
    els.metaClass.textContent = "-";
    els.metaChapter.textContent = "-";
    els.metaDifficulty.textContent = "-";
    els.metaType.textContent = "-";
    els.mcqOptions.innerHTML = "";
    els.shortAnswerWrap.classList.add("hidden");
    [els.checkAnswerBtn, els.aiExplainBtn, els.showSolutionBtn, els.markSolvedBtn, els.bookmarkBtn, els.prevQuestionBtn, els.nextQuestionBtn].forEach((b) => { b.disabled = true; });
    clearFeedback();
    renderAiTutorCard();
    return;
  }

  els.questionCounter.textContent = `Question ${state.currentIndex + 1} of ${activeItems.length}`;
  els.questionText.textContent = q.question;
  els.metaClass.textContent = `Class ${q.classLevel}`;
  els.metaChapter.textContent = q.chapter;
  els.metaDifficulty.textContent = adaptiveHardFallback && state.difficulty === "Hard" && q.difficulty !== "Hard"
    ? `Adaptive Hard (${q.difficulty})`
    : q.difficulty;
  els.metaType.textContent = q.type;
  els.bookmarkBtn.textContent = isBookmarked(q.id) ? "Bookmarked" : "Bookmark";
  els.markSolvedBtn.textContent = isSolved(q.id) ? "Solved" : "Mark Solved";
  [els.checkAnswerBtn, els.aiExplainBtn, els.showSolutionBtn, els.markSolvedBtn, els.bookmarkBtn].forEach((b) => { b.disabled = false; });
  els.prevQuestionBtn.disabled = activeItems.length <= 1;
  els.nextQuestionBtn.disabled = activeItems.length <= 1;
  clearFeedback();

  if (q.type === "MCQ") {
    els.shortAnswerWrap.classList.add("hidden");
    els.mcqOptions.innerHTML = q.options.map((opt) => {
      const active = state.draftAnswers[q.id] === opt ? "selected" : "";
      return `<button class="option-btn ${active}" type="button" data-option="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`;
    }).join("");
  } else {
    els.mcqOptions.innerHTML = "";
    els.shortAnswerWrap.classList.remove("hidden");
    els.shortAnswerInput.value = state.draftAnswers[q.id] || "";
  }
  renderAiTutorCard();
}

function renderStats() {
  const total = QUESTION_BANK.length;
  const solved = state.solvedIds.length;
  const accuracy = state.attempts ? Math.round((state.correct / state.attempts) * 100) : 0;
  const percent = total ? Math.round((solved / total) * 100) : 0;
  els.statTotal.textContent = String(total);
  els.statSolved.textContent = String(solved);
  els.statAccuracy.textContent = `${accuracy}%`;
  els.statStreak.textContent = `${state.streak || 0} days`;
  els.syllabusPercent.textContent = `${percent}%`;
  els.syllabusFill.style.width = `${percent}%`;
  renderProfileBadges();
  renderHeroSummary();
}

function renderSavedProgress() {
  if (!els.savedScope || !els.savedScore || !els.savedUpdated) return;

  const saved = state.savedProgress && state.savedProgress.classLevel && state.savedProgress.chapter
    ? state.savedProgress
    : null;

  if (!saved) {
    els.savedScope.textContent = "No saved chapter yet.";
    els.savedScore.textContent = "Last Quiz: -";
    els.savedUpdated.textContent = "Updated: -";
    return;
  }

  els.savedScope.textContent = formatScopeLabel(saved.classLevel, saved.chapter);
  els.savedScore.textContent = saved.score === null
    ? "Last Quiz: -"
    : `Last Quiz: ${saved.score}%`;
  els.savedUpdated.textContent = `Updated: ${formatSavedDate(saved.updatedAt)}`;
  renderHeroSummary();
}

function renderProfile() {
  if (!els.profileNameInput) return;
  const profile = state.profile || {};
  const name = String(profile.name || "").trim();
  const classLevel = String(profile.classLevel || "");
  const age = String(profile.age || "");
  const hasPhoto = Boolean(profile.photoDataUrl);

  els.profileNameInput.value = name;
  els.profileClassInput.value = classLevel;
  els.profileAgeInput.value = age;
  els.profileFallback.textContent = getProfileInitials(name);
  els.profileTitle.textContent = name || "Student Profile";

  const metaParts = [];
  if (classLevel) metaParts.push(`Class ${classLevel}`);
  if (age) metaParts.push(`${age} yrs`);
  els.profileSubtitle.textContent = metaParts.length ? metaParts.join(" | ") : "Add student details and a gallery photo.";

  els.profilePreview.classList.toggle("hidden", !hasPhoto);
  els.profileFallback.classList.toggle("hidden", hasPhoto);
  els.profileRemoveBtn.disabled = !hasPhoto;

  if (hasPhoto) {
    els.profilePreview.src = profile.photoDataUrl;
  } else {
    els.profilePreview.removeAttribute("src");
  }
  renderProfileBadges();
  renderHeroSummary();
}

function renderProfileBadges() {
  if (!els.profileBadges || !els.profileBadgeCount) return;
  const badges = getAchievementBadges();
  const unlockedCount = badges.filter((badge) => badge.unlocked).length;
  els.profileBadgeCount.textContent = `${unlockedCount} unlocked`;
  els.profileBadges.innerHTML = badges.map((badge) => `
    <article class="profile-badge ${badge.unlocked ? "is-unlocked" : "is-locked"}" title="${escapeHtml(badge.hint)}">
      <div class="profile-badge-icon">${escapeHtml(badge.icon)}</div>
      <div class="profile-badge-copy">
        <strong>${escapeHtml(badge.label)}</strong>
        <span>${badge.unlocked ? "Unlocked" : escapeHtml(badge.hint)}</span>
      </div>
    </article>
  `).join("");
}

function renderHeroSummary() {
  if (!els.heroSummaryGreeting) return;

  const profileName = String(state.profile?.name || "").trim();
  const focusClass = state.selectedClass !== "All" ? state.selectedClass : String(state.savedProgress?.classLevel || "");
  const focusChapter = state.selectedChapter !== "All" ? state.selectedChapter : String(state.savedProgress?.chapter || "");

  els.heroSummaryGreeting.textContent = profileName ? `Welcome back, ${profileName}` : "Today's Study Summary";
  els.heroSummaryScope.textContent = focusClass && focusChapter
    ? `Current focus: Class ${focusClass} | ${focusChapter}`
    : "Pick a class and chapter to build today's plan.";
  els.heroSolvedToday.textContent = String(getTodayActivityCount("Marked solved"));
  els.heroStreak.textContent = `${state.streak || 0} days`;
  els.heroLastQuiz.textContent = state.quizLastScore === null ? "-" : `${state.quizLastScore}%`;
  els.heroBestQuiz.textContent = state.quizBestScore ? `${state.quizBestScore}%` : "-";
  els.resumeStudyBtn.textContent = state.savedProgress?.classLevel && state.savedProgress?.chapter ? "Resume Study" : "Start Practice";

  const challenge = getDailyChallengeQuestion();
  if (!challenge) {
    els.dailyChallengeClass.textContent = "Class -";
    els.dailyChallengeChapter.textContent = "Chapter";
    els.dailyChallengeText.textContent = "A fresh challenge will appear here.";
    els.openDailyChallengeBtn.disabled = true;
    return;
  }

  els.dailyChallengeClass.textContent = `Class ${challenge.classLevel}`;
  els.dailyChallengeChapter.textContent = challenge.chapter;
  els.dailyChallengeText.textContent = challenge.question;
  els.openDailyChallengeBtn.disabled = false;
}

function updateProfileField(field, value) {
  if (!state.profile) return;
  if (field === "name") state.profile.name = String(value || "").slice(0, 60);
  if (field === "classLevel") state.profile.classLevel = ["", "6", "7", "8", "9", "10"].includes(String(value || "")) ? String(value || "") : "";
  if (field === "age") state.profile.age = String(value || "").replace(/[^\d]/g, "").slice(0, 2);
  renderProfile();
  saveState();
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Image read failed"));
    reader.readAsDataURL(file);
  });
}

async function resizeProfilePhoto(file) {
  const source = await readFileAsDataUrl(file);
  const img = new Image();
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = () => reject(new Error("Image load failed"));
    img.src = source;
  });

  const maxSize = 320;
  const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", 0.82);
}

function clampProfileCropOffsets() {
  if (!profileCropState.image || !els.profileCropCanvas) return;
  const canvas = els.profileCropCanvas;
  const drawWidth = profileCropState.image.width * profileCropState.baseScale * profileCropState.zoom;
  const drawHeight = profileCropState.image.height * profileCropState.baseScale * profileCropState.zoom;
  const maxOffsetX = Math.max(0, (drawWidth - canvas.width) / 2);
  const maxOffsetY = Math.max(0, (drawHeight - canvas.height) / 2);
  profileCropState.offsetX = Math.min(maxOffsetX, Math.max(-maxOffsetX, profileCropState.offsetX));
  profileCropState.offsetY = Math.min(maxOffsetY, Math.max(-maxOffsetY, profileCropState.offsetY));
}

function drawProfileCropCanvas() {
  if (!els.profileCropCanvas) return;
  const canvas = els.profileCropCanvas;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#e8eefb";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (!profileCropState.image) return;

  clampProfileCropOffsets();
  const scale = profileCropState.baseScale * profileCropState.zoom;
  const drawWidth = profileCropState.image.width * scale;
  const drawHeight = profileCropState.image.height * scale;
  const x = (canvas.width - drawWidth) / 2 + profileCropState.offsetX;
  const y = (canvas.height - drawHeight) / 2 + profileCropState.offsetY;

  ctx.drawImage(profileCropState.image, x, y, drawWidth, drawHeight);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

  ctx.strokeStyle = "rgba(20, 83, 209, 0.28)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 3, 0);
  ctx.lineTo(canvas.width / 3, canvas.height);
  ctx.moveTo((canvas.width * 2) / 3, 0);
  ctx.lineTo((canvas.width * 2) / 3, canvas.height);
  ctx.moveTo(0, canvas.height / 3);
  ctx.lineTo(canvas.width, canvas.height / 3);
  ctx.moveTo(0, (canvas.height * 2) / 3);
  ctx.lineTo(canvas.width, (canvas.height * 2) / 3);
  ctx.stroke();
}

function resetProfileCrop() {
  if (!profileCropState.image || !els.profileCropCanvas) return;
  const canvas = els.profileCropCanvas;
  profileCropState.baseScale = Math.max(canvas.width / profileCropState.image.width, canvas.height / profileCropState.image.height);
  profileCropState.zoom = 1;
  profileCropState.offsetX = 0;
  profileCropState.offsetY = 0;
  els.profileCropZoom.value = "100";
  drawProfileCropCanvas();
}

function closeProfileCropModal() {
  profileCropState.image = null;
  profileCropState.sourceDataUrl = "";
  profileCropState.dragging = false;
  els.profileCropModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
  els.profilePhotoInput.value = "";
}

async function openProfileCropModal(file) {
  const source = await readFileAsDataUrl(file);
  const image = new Image();
  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = () => reject(new Error("Image load failed"));
    image.src = source;
  });

  profileCropState.image = image;
  profileCropState.sourceDataUrl = source;
  els.profileCropModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
  resetProfileCrop();
}

function applyProfileCropZoom() {
  const nextZoom = Number(els.profileCropZoom.value) / 100;
  if (!Number.isFinite(nextZoom) || nextZoom <= 0) return;
  profileCropState.zoom = nextZoom;
  drawProfileCropCanvas();
}

function beginProfileCropDrag(clientX, clientY) {
  if (!profileCropState.image) return;
  profileCropState.dragging = true;
  profileCropState.dragStartX = clientX;
  profileCropState.dragStartY = clientY;
  profileCropState.startOffsetX = profileCropState.offsetX;
  profileCropState.startOffsetY = profileCropState.offsetY;
}

function moveProfileCropDrag(clientX, clientY) {
  if (!profileCropState.dragging) return;
  profileCropState.offsetX = profileCropState.startOffsetX + (clientX - profileCropState.dragStartX);
  profileCropState.offsetY = profileCropState.startOffsetY + (clientY - profileCropState.dragStartY);
  drawProfileCropCanvas();
}

function endProfileCropDrag() {
  profileCropState.dragging = false;
}

function exportProfileCrop() {
  if (!profileCropState.image || !els.profileCropCanvas) return "";
  drawProfileCropCanvas();
  return els.profileCropCanvas.toDataURL("image/jpeg", 0.86);
}

async function handleProfilePhotoChange(file) {
  if (!file) return;
  try {
    await openProfileCropModal(file);
  } catch (err) {
    console.warn("Profile photo update failed", err);
    alert("Profile photo could not be uploaded. Try another image.");
  }
}

function removeProfilePhoto() {
  if (!state.profile.photoDataUrl) return;
  state.profile.photoDataUrl = "";
  renderProfile();
  saveState();
}

function applyProfileCrop() {
  const photoDataUrl = exportProfileCrop();
  if (!photoDataUrl) return;
  state.profile.photoDataUrl = photoDataUrl;
  renderProfile();
  saveState();
  pushActivity("Updated student profile photo.");
  renderActivity();
  closeProfileCropModal();
}

function renderOcrPreview() {
  if (!els.ocrPreviewCount || !els.ocrPreviewBox) return;

  if (state.selectedClass === "All" || state.selectedChapter === "All") {
    els.ocrPreviewCount.textContent = "0 items";
    els.ocrPreviewBox.className = "ocr-preview-empty";
    els.ocrPreviewBox.textContent = "Select a class and chapter to see OCR-imported questions.";
    return;
  }

  const items = getOcrChapterItems();
  els.ocrPreviewCount.textContent = `${items.length} items`;

  if (!items.length) {
    els.ocrPreviewBox.className = "ocr-preview-empty";
    els.ocrPreviewBox.textContent = "No OCR question snippets are available for this chapter yet.";
    return;
  }

  els.ocrPreviewBox.className = "ocr-preview-list";
  els.ocrPreviewBox.innerHTML = items.slice(0, 12).map((item, index) => `
    <article class="ocr-preview-item">
      <div class="ocr-preview-item-head">
        <span>Question ${index + 1}</span>
        <span>Class ${escapeHtml(state.selectedClass)}</span>
      </div>
      <p>${escapeHtml(item)}</p>
    </article>
  `).join("");
}

function renderBookmarks() {
  if (els.bookmarkCount) {
    els.bookmarkCount.textContent = `${state.bookmarkedIds.length} saved`;
  }
  if (els.clearBookmarksBtn) {
    els.clearBookmarksBtn.disabled = !state.bookmarkedIds.length;
  }

  if (!state.bookmarkedIds.length) {
    els.bookmarkList.innerHTML = "<li>No bookmarks yet. Save important questions and revise faster.</li>";
    return;
  }

  const query = normalize(bookmarkSearchTerm);
  const rows = state.bookmarkedIds
    .map((id) => QUESTION_BANK.find((q) => q.id === id))
    .filter(Boolean)
    .sort((a, b) => (state.bookmarkMeta[b.id] || 0) - (state.bookmarkMeta[a.id] || 0))
    .filter((q) => {
      if (!query) return true;
      return normalize(`${q.question} ${q.chapter} class ${q.classLevel} ${q.difficulty}`).includes(query);
    });

  if (!rows.length) {
    els.bookmarkList.innerHTML = "<li>No bookmarked question matched your search.</li>";
    return;
  }

  els.bookmarkList.innerHTML = rows.slice(0, 20).map((q) => `
    <li class="bookmark-item">
      <div class="bookmark-head">
        <strong>Class ${q.classLevel} - ${escapeHtml(q.chapter)}</strong>
        <span class="bookmark-chip">${escapeHtml(q.difficulty)}</span>
      </div>
      <p class="bookmark-question">${escapeHtml(q.question)}</p>
      <div class="bookmark-actions">
        <button class="secondary-btn" type="button" data-open-bookmark="${q.id}">Open</button>
        <button class="secondary-btn" type="button" data-remove-bookmark="${q.id}">Remove</button>
      </div>
    </li>
  `).join("");
}

function getWeakTopicRows(limit = 5) {
  return Object.entries(state.chapterIncorrectCounts)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([topic, mistakes]) => {
      const key = topic.replace("Class ", "").replace(" - ", "::");
      const entry = state.progressByScope[key];
      const accuracy = entry && entry.attempts ? Math.round((entry.correct / entry.attempts) * 100) : 0;
      return { topic, mistakes, accuracy };
    });
}

function getWeakTopicLevel(mistakes, accuracy) {
  if (mistakes >= 4 || accuracy < 40) return "high";
  if (mistakes >= 2 || accuracy < 70) return "medium";
  return "low";
}

function renderWeakTopicsDashboard() {
  if (!els.weakTopicsDashboard) return;
  const rows = getWeakTopicRows(3);
  if (!rows.length) {
    els.weakTopicsDashboard.innerHTML = "<p class=\"weak-dashboard-empty\">No weak topics yet. Incorrect answers will appear here.</p>";
    return;
  }

  els.weakTopicsDashboard.innerHTML = rows.map(({ topic, mistakes, accuracy }) => {
    const level = getWeakTopicLevel(mistakes, accuracy);
    const label = level === "high" ? "High Risk" : level === "medium" ? "Needs Work" : "Improving";
    return `
      <article class="weak-topic-card weak-topic-card--${level}">
        <div class="weak-topic-head">
          <strong>${escapeHtml(topic)}</strong>
          <span class="weak-topic-badge weak-topic-badge--${level}">${label}</span>
        </div>
        <div class="weak-topic-stats">
          <span>${mistakes} mistakes</span>
          <span>${accuracy}% accuracy</span>
        </div>
      </article>
    `;
  }).join("");
}

function renderRecommendations() {
  const rows = getWeakTopicRows(5);
  if (!rows.length) {
    els.recommendationList.innerHTML = "<li>No weak-topic data yet. Start practicing.</li>";
    return;
  }
  els.recommendationList.innerHTML = rows.map(({ topic, mistakes, accuracy }) => {
    return `<li>${escapeHtml(topic)} | ${mistakes} mistakes | ${accuracy}% accuracy</li>`;
  }).join("");
}

function renderActivity() {
  if (!state.activity.length) {
    els.activityList.innerHTML = "<li>No activity yet.</li>";
    return;
  }
  els.activityList.innerHTML = state.activity.slice(0, 8).map((item) => `<li>${escapeHtml(item.text)}<br /><small>${new Date(item.at).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</small></li>`).join("");
}

function recordAttempt(id, ok) {
  state.attempts += 1;
  const q = QUESTION_BANK.find((item) => item.id === id);
  if (q) {
    const { key, entry } = getOrCreateScopeProgress(q.classLevel, q.chapter);
    entry.attempts += 1;
    if (ok) entry.correct += 1;
    entry.lastVisitedAt = Date.now();
    state.lastScopeKey = key;
  }
  if (ok) {
    state.correct += 1;
    if (!isSolved(id)) state.solvedIds.push(id);
  } else {
    state.incorrectCounts[id] = (state.incorrectCounts[id] || 0) + 1;
    if (q) {
      const chapterKey = `Class ${q.classLevel} - ${q.chapter}`;
      state.chapterIncorrectCounts[chapterKey] = (state.chapterIncorrectCounts[chapterKey] || 0) + 1;
    }
  }
}

function checkAnswer() {
  const q = currentQuestion();
  if (!q) return;
  let ok = false;

  if (q.type === "MCQ") {
    const selected = state.draftAnswers[q.id];
    if (!selected) { els.feedbackBox.textContent = "Select one option first."; els.feedbackBox.className = "feedback bad"; return; }
    ok = selected === q.answer;
  } else {
    const value = els.shortAnswerInput.value;
    if (!value.trim()) { els.feedbackBox.textContent = "Type your answer first."; els.feedbackBox.className = "feedback bad"; return; }
    state.draftAnswers[q.id] = value;
    ok = (q.accepted || [q.answer]).map((a) => normalize(a)).includes(normalize(value));
  }

  recordAttempt(q.id, ok);
  els.feedbackBox.textContent = ok ? "Correct. Great work!" : `Not correct. Answer: ${q.answer}`;
  els.feedbackBox.className = `feedback ${ok ? "ok" : "bad"}`;
  els.solutionBox.textContent = `Explanation: ${q.explanation}`;
  els.solutionBox.className = "solution";
  showAiExplanation(q, { ok });
  renderStats();
  renderSavedProgress();
  renderRecommendations();
  renderWeakTopicsDashboard();
  saveState();
}

function showSolution() {
  const q = currentQuestion();
  if (!q) return;
  els.solutionBox.textContent = `Answer: ${q.answer} | Explanation: ${q.explanation}`;
  els.solutionBox.className = "solution";
  showAiExplanation(q, { includeAnswer: true });
}

function explainWithAi() {
  const q = currentQuestion();
  if (!q) return;
  showAiExplanation(q, { includeAnswer: true });
}

function markSolved() {
  const q = currentQuestion();
  if (!q) return;
  if (!isSolved(q.id)) {
    state.solvedIds.push(q.id);
    pushActivity(`Marked solved in ${q.chapter}.`);
  }
  renderPractice();
  renderStats();
  renderSavedProgress();
  renderActivity();
  saveState();
}

function toggleBookmark() {
  const q = currentQuestion();
  if (!q) return;
  if (isBookmarked(q.id)) {
    state.bookmarkedIds = state.bookmarkedIds.filter((id) => id !== q.id);
    delete state.bookmarkMeta[q.id];
    pushActivity(`Removed bookmark from ${q.chapter}.`);
  } else {
    state.bookmarkedIds.push(q.id);
    state.bookmarkMeta[q.id] = Date.now();
    pushActivity(`Bookmarked ${q.chapter} question.`);
  }
  applyFilters();
  saveState();
}

function removeBookmarkById(id) {
  if (!id) return;
  const question = QUESTION_BANK.find((item) => item.id === id);
  state.bookmarkedIds = state.bookmarkedIds.filter((item) => item !== id);
  delete state.bookmarkMeta[id];
  pushActivity(question ? `Removed bookmark from ${question.chapter}.` : "Removed one bookmark.");
  applyFilters();
  saveState();
}

function clearAllBookmarks() {
  if (!state.bookmarkedIds.length) return;
  state.bookmarkedIds = [];
  state.bookmarkMeta = {};
  pushActivity("Cleared all bookmarks.");
  applyFilters();
  saveState();
}

function moveQuestion(step) {
  const items = getActivePracticeItems();
  if (!items.length) return;
  const len = items.length;
  state.currentIndex = (state.currentIndex + step + len) % len;
  renderPractice();
  saveState();
}

function randomQuestion() {
  const items = getActivePracticeItems();
  if (!items.length) return;
  state.currentIndex = Math.floor(Math.random() * items.length);
  renderPractice();
  saveState();
}

function applyFilters() {
  filteredQuestions = getFilteredQuestions();
  const activeItems = getActivePracticeItems();
  if (state.currentIndex >= activeItems.length) state.currentIndex = Math.max(activeItems.length - 1, 0);
  touchCurrentScope();
  renderPractice();
  renderOcrPreview();
  renderChapterLibrary();
  renderStats();
  renderSavedProgress();
  renderBookmarks();
  renderWeakTopicsDashboard();
  renderRecommendations();
  renderActivity();
  refreshQuizSetupHint();
  saveState();
}

function syncInputs() {
  els.difficultyFilter.value = state.difficulty;
  els.typeFilter.value = state.questionType;
  els.searchInput.value = state.search;
  els.bookmarkOnly.checked = state.bookmarkOnly;
  els.weakOnly.checked = state.weakOnly;
  els.timerPreset.value = String(state.timerDuration);
  if (els.bookmarkSearchInput) els.bookmarkSearchInput.value = bookmarkSearchTerm;
}

function setQuizSetupHint(message, type = "info") {
  if (!els.quizSetupHint) return;
  if (!message) {
    els.quizSetupHint.textContent = "";
    els.quizSetupHint.className = "setup-hint hidden";
    return;
  }
  els.quizSetupHint.textContent = message;
  els.quizSetupHint.className = `setup-hint ${type}`;
}

function getQuizPoolWithFallback() {
  const filteredPool = getFilteredQuestions().filter((q) => q.type === "MCQ");
  if (filteredPool.length) {
    return { pool: filteredPool, note: adaptiveHardFallback ? "No strict hard MCQs found here, so adaptive hard questions are used." : "" };
  }

  const query = normalize(state.search);
  const chapterScopePool = QUESTION_BANK.filter((q) => {
    const chapterKey = `Class ${q.classLevel} - ${q.chapter}`;
    if (state.selectedClass !== "All" && String(q.classLevel) !== state.selectedClass) return false;
    if (state.selectedChapter !== "All" && !chapterMatches(q.classLevel, state.selectedChapter, q.chapter)) return false;
    if (state.bookmarkOnly && !isBookmarked(q.id)) return false;
    if (state.weakOnly && !(state.chapterIncorrectCounts[chapterKey] >= 1)) return false;
    if (q.type !== "MCQ") return false;
    if (!query) return true;
    const bag = normalize(`${q.question} ${q.chapter} ${(q.tags || []).join(" ")} ${q.explanation}`);
    return bag.includes(query);
  });

  if (chapterScopePool.length) {
    return { pool: chapterScopePool, note: "No MCQs matched exact difficulty. Using available MCQs from this filter." };
  }

  if (state.selectedClass !== "All") {
    const classPool = QUESTION_BANK.filter((q) => String(q.classLevel) === state.selectedClass && q.type === "MCQ");
    if (classPool.length) {
      return { pool: classPool, note: "Current chapter has no MCQ quiz set. Using Class-wide MCQs." };
    }
  }

  return { pool: [], note: "No MCQ questions available for quiz in this selection yet." };
}

function refreshQuizSetupHint() {
  const previousAdaptiveState = adaptiveHardFallback;
  const { pool, note } = getQuizPoolWithFallback();
  adaptiveHardFallback = previousAdaptiveState;
  if (!pool.length) {
    setQuizSetupHint("No MCQ questions available for this exact filter. Change Chapter or Type to continue.", "error");
    return;
  }
  setQuizSetupHint(`${pool.length} MCQ question(s) ready for quiz. ${note}`.trim(), "info");
}

function switchMode(mode) {
  state.mode = mode;
  const practice = mode === "practice";
  els.practiceTab.classList.toggle("active", practice);
  els.quizTab.classList.toggle("active", !practice);
  els.practiceTab.setAttribute("aria-selected", String(practice));
  els.quizTab.setAttribute("aria-selected", String(!practice));
  els.practiceView.classList.toggle("hidden", !practice);
  els.quizView.classList.toggle("hidden", practice);
  if (practice) {
    applyFilters();
  } else {
    renderQuizIdle();
  }
  saveState();
}

function renderQuizIdle() {
  els.quizSetup.classList.remove("hidden");
  els.quizPlay.classList.add("hidden");
  els.quizResult.classList.add("hidden");
  els.quizFeedback.className = "feedback hidden";
  els.quizFeedback.textContent = "";
  refreshQuizSetupHint();
}

function startQuiz() {
  const { pool, note } = getQuizPoolWithFallback();
  const req = Number(els.quizLengthInput.value);
  const len = Math.max(1, Math.min(20, Number.isFinite(req) ? req : 8, pool.length));

  if (!pool.length) {
    setQuizSetupHint("No MCQ question available for this filter. Try changing Chapter or Type.", "error");
    return;
  }

  const countHint = len < (Number.isFinite(req) ? req : 8)
    ? `Only ${pool.length} quiz question(s) available for this filter.`
    : "";
  setQuizSetupHint([note, countHint].filter(Boolean).join(" "), "info");
  quizState.questions = shuffle(pool).slice(0, len);
  quizState.index = 0;
  quizState.score = 0;
  quizState.selected = null;
  quizState.locked = false;

  els.quizSetup.classList.add("hidden");
  els.quizResult.classList.add("hidden");
  els.quizPlay.classList.remove("hidden");
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = quizState.questions[quizState.index];
  if (!q) return;
  const total = quizState.questions.length;
  const isLast = quizState.index === total - 1;

  els.quizProgress.textContent = `Question ${quizState.index + 1} of ${total}`;
  els.quizQuestionText.textContent = q.question;
  els.quizOptions.innerHTML = q.options.map((opt) => {
    const active = quizState.selected === opt ? "selected" : "";
    return `<button class="option-btn ${active}" type="button" data-quiz-option="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`;
  }).join("");
  els.quizFeedback.className = "feedback hidden";
  els.quizFeedback.textContent = "";
  els.quizSubmitBtn.disabled = false;
  els.quizNextBtn.disabled = true;
  els.quizNextBtn.textContent = isLast ? "Finish" : "Next";
}

function submitQuiz() {
  if (quizState.locked) return;
  const q = quizState.questions[quizState.index];
  if (!q) return;
  if (!quizState.selected) {
    els.quizFeedback.textContent = "Select one option first.";
    els.quizFeedback.className = "feedback bad";
    return;
  }

  const ok = quizState.selected === q.answer;
  recordAttempt(q.id, ok);
  if (ok) {
    quizState.score += 1;
    els.quizFeedback.textContent = `Correct. ${q.explanation}`;
    els.quizFeedback.className = "feedback ok";
  } else {
    els.quizFeedback.textContent = `Incorrect. Correct answer: ${q.answer}. ${q.explanation}`;
    els.quizFeedback.className = "feedback bad";
  }

  quizState.locked = true;
  els.quizSubmitBtn.disabled = true;
  els.quizNextBtn.disabled = false;
  renderStats();
  renderRecommendations();
  saveState();
}

function nextQuiz() {
  if (!quizState.locked) return;
  if (quizState.index >= quizState.questions.length - 1) {
    finishQuiz();
    return;
  }
  quizState.index += 1;
  quizState.selected = null;
  quizState.locked = false;
  renderQuizQuestion();
}

function finishQuiz() {
  const total = quizState.questions.length;
  const pct = total ? Math.round((quizState.score / total) * 100) : 0;
  state.quizLastScore = pct;
  if (pct > state.quizBestScore) state.quizBestScore = pct;
  const scope = getProgressScopeFromSelection();
  if (scope) {
    const { key, entry } = getOrCreateScopeProgress(scope.classLevel, scope.chapter);
    entry.lastScore = pct;
    entry.bestScore = entry.bestScore === null ? pct : Math.max(entry.bestScore, pct);
    entry.lastVisitedAt = Date.now();
    state.lastScopeKey = key;
    updateSavedProgress({ classLevel: scope.classLevel, chapter: scope.chapter, score: pct, updatedAt: entry.lastVisitedAt });
  }
  pushActivity(`Finished quiz: ${pct}%.`);

  els.quizPlay.classList.add("hidden");
  els.quizResult.classList.remove("hidden");
  els.quizScoreHeadline.textContent = `Score: ${quizState.score}/${total} (${pct}%)`;
  els.quizSummary.textContent = pct >= 85
    ? `Excellent. Best quiz score: ${state.quizBestScore}%.`
    : pct < 50
      ? `Revise weak topics and retry. Best quiz score: ${state.quizBestScore}%.`
      : `Good attempt. Best quiz score: ${state.quizBestScore}%.`;

  renderActivity();
  renderSavedProgress();
  saveState();
}

function selectQuizOption(value) {
  if (quizState.locked) return;
  quizState.selected = value;
  els.quizOptions.querySelectorAll("button[data-quiz-option]").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.quizOption === value);
  });
}

function formatTime(seconds) {
  const mm = Math.floor(seconds / 60);
  const ss = seconds % 60;
  return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}

function updateTimer() { els.timerDisplay.textContent = formatTime(state.timerRemaining); }
function stopTimer() { if (timerInterval) { clearInterval(timerInterval); timerInterval = null; } state.timerRunning = false; }

function startTimer() {
  if (state.timerRunning) return;
  if (state.timerRemaining <= 0) state.timerRemaining = state.timerDuration;
  state.timerRunning = true;
  timerInterval = setInterval(() => {
    state.timerRemaining -= 1;
    if (state.timerRemaining <= 0) {
      state.timerRemaining = 0;
      stopTimer();
      state.sessionsCompleted = Number(state.sessionsCompleted || 0) + 1;
      pushActivity("Completed one focus session.");
      renderActivity();
      alert("Timer complete. Take a short break.");
    }
    updateTimer();
    saveState();
  }, 1000);
  saveState();
}

function pauseTimer() { stopTimer(); saveState(); }
function resetTimer() { stopTimer(); state.timerRemaining = state.timerDuration; updateTimer(); saveState(); }

function applyTimerPreset() {
  const preset = Number(els.timerPreset.value);
  if (!Number.isFinite(preset) || preset <= 0) return;
  state.timerDuration = preset;
  state.timerRemaining = preset;
  updateTimer();
  saveState();
}

function exportProgress() {
  const payload = {
    exportedAt: new Date().toISOString(),
    totalQuestions: QUESTION_BANK.length,
    solved: state.solvedIds.length,
    accuracy: state.attempts ? Math.round((state.correct / state.attempts) * 100) : 0,
    state
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `math-bank-progress-${todayKey().replaceAll("-", "")}.json`;
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function setFocusMode(on) {
  state.focusMode = Boolean(on);
  document.body.classList.toggle("focus-mode", state.focusMode);
  els.focusModeBtn.textContent = `Focus Mode: ${state.focusMode ? "On" : "Off"}`;
  saveState();
}

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.body.dataset.theme = state.theme;
  if (els.themeToggleBtn) {
    els.themeToggleBtn.textContent = state.theme === "dark" ? "Light Mode" : "Dark Mode";
  }
  saveState();
}

function openQuestionById(id) {
  const q = QUESTION_BANK.find((item) => item.id === id);
  if (!q) return;
  state.selectedClass = String(q.classLevel);
  state.selectedChapter = q.chapter;
  state.difficulty = "All";
  state.questionType = "All";
  state.search = "";
  state.bookmarkOnly = false;
  state.weakOnly = false;
  state.currentIndex = 0;
  renderClassChips();
  renderChapterOptions();
  syncInputs();
  const matches = getFilteredQuestions();
  state.currentIndex = Math.max(matches.findIndex((item) => item.id === id), 0);
  switchMode("practice");
  saveState();
}

function jumpToBookmark(id) {
  openQuestionById(id);
}

function resumeStudy() {
  const saved = state.savedProgress;
  if (saved?.classLevel && saved?.chapter) {
    state.selectedClass = String(saved.classLevel);
    state.selectedChapter = saved.chapter;
    state.currentIndex = 0;
    renderClassChips();
    renderChapterOptions();
    syncInputs();
  }
  switchMode("practice");
  saveState();
}

function openDailyChallenge() {
  const challenge = getDailyChallengeQuestion();
  if (!challenge) return;
  openQuestionById(challenge.id);
}

async function sendTutorMessage() {
  if (tutorChatPending) return;
  const message = String(els.aiTutorInput?.value || "").trim();
  if (!message) return;
  
  const q = currentQuestion() || null;
  ensureTutorChatForQuestion(q);
  
  state.tutorChatHistory.push({ role: "user", text: message, at: Date.now() });
  state.tutorChatHistory.push({ role: "assistant", text: "Thinking...", at: Date.now(), pending: true });
  els.aiTutorInput.value = "";
  renderTutorChat();
  setTutorChatPending(true);

  try {
    const reply = await fetchTutorReply(message, q);
    state.tutorChatHistory[state.tutorChatHistory.length - 1] = {
      role: "assistant",
      text: reply || "I could not generate a reply for this question.",
      at: Date.now()
    };
    pushActivity(q ? "Asked AI tutor about a question." : "Asked AI tutor a general math question.");
    renderActivity();
  } catch (err) {
    state.tutorChatHistory[state.tutorChatHistory.length - 1] = {
      role: "assistant",
      text: buildTutorFallbackReply(message, q, err.message),
      at: Date.now()
    };
  } finally {
    if (state.tutorChatHistory.length > 12) {
      state.tutorChatHistory = state.tutorChatHistory.slice(-12);
    }
    renderTutorChat();
    saveState();
    setTutorChatPending(false);
  }
}

function clearTutorChat() {
  const q = currentQuestion() || null;
  ensureTutorChatForQuestion(q);
  renderTutorChat();
  saveState();
}

function bindEvents() {
  els.classChips.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-class]");
    if (!btn) return;
    state.selectedClass = btn.dataset.class;
    state.currentIndex = 0;
    renderClassChips();
    renderChapterOptions();
    applyFilters();
  });

  if (els.chapterLibrary) {
    els.chapterLibrary.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-library-chapter]");
      if (!btn || btn.disabled) return;
      state.selectedChapter = btn.dataset.libraryChapter;
      state.currentIndex = 0;
      renderChapterOptions();
      applyFilters();
    });
  }

  els.chapterFilter.addEventListener("change", () => { state.selectedChapter = els.chapterFilter.value; state.currentIndex = 0; applyFilters(); });
  els.difficultyFilter.addEventListener("change", () => { state.difficulty = els.difficultyFilter.value; state.currentIndex = 0; applyFilters(); });
  els.typeFilter.addEventListener("change", () => { state.questionType = els.typeFilter.value; state.currentIndex = 0; applyFilters(); });
  els.searchInput.addEventListener("input", () => { state.search = els.searchInput.value; state.currentIndex = 0; applyFilters(); });
  els.bookmarkOnly.addEventListener("change", () => { state.bookmarkOnly = els.bookmarkOnly.checked; state.currentIndex = 0; applyFilters(); });
  els.weakOnly.addEventListener("change", () => { state.weakOnly = els.weakOnly.checked; state.currentIndex = 0; applyFilters(); });

  els.clearFiltersBtn.addEventListener("click", () => {
    state.selectedClass = "All";
    state.selectedChapter = "All";
    state.difficulty = "All";
    state.questionType = "All";
    state.search = "";
    state.bookmarkOnly = false;
    state.weakOnly = false;
    state.currentIndex = 0;
    renderClassChips();
    renderChapterOptions();
    syncInputs();
    applyFilters();
  });

  els.randomQuestionBtn.addEventListener("click", randomQuestion);
  els.prevQuestionBtn.addEventListener("click", () => moveQuestion(-1));
  els.nextQuestionBtn.addEventListener("click", () => moveQuestion(1));
  els.checkAnswerBtn.addEventListener("click", checkAnswer);
  els.aiExplainBtn.addEventListener("click", explainWithAi);
  els.showSolutionBtn.addEventListener("click", showSolution);
  els.markSolvedBtn.addEventListener("click", markSolved);
  els.bookmarkBtn.addEventListener("click", toggleBookmark);

  els.mcqOptions.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-option]");
    if (!btn) return;
    const q = currentQuestion();
    if (!q) return;
    state.draftAnswers[q.id] = btn.dataset.option;
    renderPractice();
    saveState();
  });

  els.shortAnswerInput.addEventListener("input", () => {
    const q = currentQuestion();
    if (!q || q.type !== "Short") return;
    state.draftAnswers[q.id] = els.shortAnswerInput.value;
    saveState();
  });

  els.bookmarkList.addEventListener("click", (e) => {
    const openBtn = e.target.closest("button[data-open-bookmark]");
    if (openBtn) {
      jumpToBookmark(openBtn.dataset.openBookmark);
      return;
    }

    const removeBtn = e.target.closest("button[data-remove-bookmark]");
    if (removeBtn) {
      removeBookmarkById(removeBtn.dataset.removeBookmark);
    }
  });

  if (els.clearBookmarksBtn) {
    els.clearBookmarksBtn.addEventListener("click", clearAllBookmarks);
  }

  if (els.bookmarkSearchInput) {
    els.bookmarkSearchInput.addEventListener("input", () => {
      bookmarkSearchTerm = els.bookmarkSearchInput.value;
      renderBookmarks();
    });
  }

  els.practiceTab.addEventListener("click", () => switchMode("practice"));
  els.quizTab.addEventListener("click", () => switchMode("quiz"));
  els.startQuizBtn.addEventListener("click", startQuiz);
  els.quizSubmitBtn.addEventListener("click", submitQuiz);
  els.quizNextBtn.addEventListener("click", nextQuiz);
  els.playAgainBtn.addEventListener("click", renderQuizIdle);
  els.quizOptions.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-quiz-option]");
    if (!btn) return;
    selectQuizOption(btn.dataset.quizOption);
  });

  els.timerStartBtn.addEventListener("click", startTimer);
  els.timerPauseBtn.addEventListener("click", pauseTimer);
  els.timerResetBtn.addEventListener("click", resetTimer);
  els.timerPreset.addEventListener("change", applyTimerPreset);
  els.themeToggleBtn.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  els.exportBtn.addEventListener("click", exportProgress);
  els.focusModeBtn.addEventListener("click", () => setFocusMode(!state.focusMode));

  els.profileNameInput.addEventListener("input", () => updateProfileField("name", els.profileNameInput.value));
  els.profileClassInput.addEventListener("change", () => updateProfileField("classLevel", els.profileClassInput.value));
  els.profileAgeInput.addEventListener("input", () => updateProfileField("age", els.profileAgeInput.value));
  els.profileUploadBtn.addEventListener("click", () => els.profilePhotoInput.click());
  els.profilePhotoInput.addEventListener("change", () => handleProfilePhotoChange(els.profilePhotoInput.files && els.profilePhotoInput.files[0]));
  els.profileRemoveBtn.addEventListener("click", removeProfilePhoto);

  els.profileCropZoom.addEventListener("input", applyProfileCropZoom);
  els.profileCropResetBtn.addEventListener("click", resetProfileCrop);
  els.profileCropCancelBtn.addEventListener("click", closeProfileCropModal);
  els.profileCropCloseBtn.addEventListener("click", closeProfileCropModal);
  els.profileCropApplyBtn.addEventListener("click", applyProfileCrop);
  els.resumeStudyBtn.addEventListener("click", resumeStudy);
  els.openDailyChallengeBtn.addEventListener("click", openDailyChallenge);
  els.aiTutorUseCurrentBtn.addEventListener("click", () => renderAiTutorCard(true));
  els.aiTutorSendBtn.addEventListener("click", sendTutorMessage);
  els.aiTutorClearChatBtn.addEventListener("click", clearTutorChat);
  els.aiTutorInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendTutorMessage();
    }
  });
  els.profileCropModal.addEventListener("click", (e) => {
    if (e.target === els.profileCropModal) closeProfileCropModal();
  });

  els.profileCropCanvas.addEventListener("mousedown", (e) => beginProfileCropDrag(e.clientX, e.clientY));
  window.addEventListener("mousemove", (e) => moveProfileCropDrag(e.clientX, e.clientY));
  window.addEventListener("mouseup", endProfileCropDrag);
  els.profileCropCanvas.addEventListener("touchstart", (e) => {
    const touch = e.touches[0];
    if (!touch) return;
    beginProfileCropDrag(touch.clientX, touch.clientY);
  }, { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (!profileCropState.dragging) return;
    const touch = e.touches[0];
    if (!touch) return;
    e.preventDefault();
    moveProfileCropDrag(touch.clientX, touch.clientY);
  }, { passive: false });
  window.addEventListener("touchend", endProfileCropDrag, { passive: true });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !els.profileCropModal.classList.contains("hidden")) {
      closeProfileCropModal();
    }
  });
}

function init() {
  loadState();
  maintainStreak();
  renderProfile();
  renderClassChips();
  renderChapterOptions();
  syncInputs();
  applyTheme(state.theme);
  setFocusMode(state.focusMode);
  updateTimer();
  bindEvents();
  switchMode(state.mode === "quiz" ? "quiz" : "practice");
  applyFilters();
}

init();
