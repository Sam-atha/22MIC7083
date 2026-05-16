const http = require("http");

const data = JSON.stringify({
  email: "samatha.22mic7083@vitapstudent.ac.in",
  name: "Samatha Velagana",
  mobileNo: "7386119493",
  githubUsername: "Sam-atha",
  rollNo: "22MIC7083",
  accessCode: "SfFuWg"
});

const options = {
  hostname: "4.224.186.213",
  path: "/evaluation-service/register",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": data.length
  }
};

const req = http.request(options, (res) => {
  let body = "";

  res.on("data", chunk => body += chunk);

  res.on("end", () => {
    console.log("REGISTER RESPONSE:");
    console.log(body);
  });
});

req.write(data);
req.end();