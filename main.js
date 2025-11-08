import fetch from "node-fetch";

async function main() {
  try {
    const payload = {
      msg: "let's goooooo ",
      url: "https://my-testproject-production.up.railway.app/get-code"
    };

    const res = await fetch("https://test.icorp.uz/interview.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const postData = await res.json();
    const part1 = postData.part1;
    console.log("part1:", part1);

    const part2Response = await fetch("https://my-testproject-production.up.railway.app/get-code/get-part2");
    const part2Array = await part2Response.json();
    
    const part2 = part2Array.at(-1).part2;
    console.log("part2:", part2);

    const combinedCode = part1 + part2;

    const finalRequest = await fetch(`https://test.icorp.uz/interview.php?code=${combinedCode}`);
    const finalMessage = await finalRequest.text();

    console.log(finalMessage);
  } catch (error) {
    console.error(error.message);
  }
}

main();
