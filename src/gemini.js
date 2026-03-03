import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyCYih9Sttqv9_x-hL58DYQM8_h64EHkASw");

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash"
});

async function run(prompt) {
  console.log("TYPE:", typeof prompt);
  console.log("VALUE:", prompt);   ///yaha ye likhne se correct hua h
  const result = await model.generateContent(prompt);
  return result.response.text();
}


export default run;
