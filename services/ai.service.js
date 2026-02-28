// export const requestAI = async (payload) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve({
//         answer: `AI Response:\n\nYou asked: "${payload.query}"`,
//         fixedCode: payload.code + "\n\n// ✅ AI added this comment",
//       });
//     }, 1000);
//   });
// };



export async function requestAI({ query, code, language }) {
  const lowerQuery = query.toLowerCase();

  // ================= ERROR EXPLANATION =================
  if (lowerQuery.includes("explain this error")) {
    return {
      answer: `This is a syntax error in your ${language} code.

Possible reasons:
• Missing bracket or parenthesis
• Incorrect function declaration
• Mixing syntax from another language

Fix the highlighted structure in your editor.`,
    };
  }

  // ================= JAVASCRIPT AUTO FIX =================
  if (language === "javascript") {
    if (code.includes("function test( {")) {
      return {
        answer: `Your function declaration is missing a closing parenthesis.

Corrected version below:`,

        fixedCode: `function test() {
  
}`,
      };
    }
  }

  // ================= PYTHON AUTO FIX =================
  if (language === "python") {
    if (code.includes("def test(")) {
      return {
        answer: `Your Python function is missing a closing parenthesis and colon.

Corrected version below:`,

        fixedCode: `def test():
    pass`,
      };
    }
  }

  // ================= ROOM SUMMARY =================
  if (lowerQuery.includes("summarize")) {
    return {
      answer: `📋 Room Summary

• Current Language: ${language}
• Total Lines: ${code.split("\n").length}

Code Preview:
${code.substring(0, 120)}...

The team is actively working on this file.`,
    };
  }

  // ================= DEFAULT RESPONSE =================
  return {
    answer: `AI Response:

You asked: "${query}"

Here is your current ${language} code:

${code}`,
  };
}