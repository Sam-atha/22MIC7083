const http = require("http");

const accessCode = process.argv[2]; // 👈 IMPORTANT FIX

const data = JSON.stringify({
email: "samatha.22mic7083@vitapstudent.ac.in",
name: "samatha velagana",
rollNo: "22mic7083",
accessCode: "SfFuWg",
clientID: "95e2bbf9-572c-4f01-a515-84810763c4ee",
clientSecret: "KrdcfqpwZGyKpjqe"
});

const options = {
  hostname: "4.224.186.213",
  path: "/evaluation-service/auth",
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
    console.log("AUTH RESPONSE:");
    console.log(body);
  });
});

req.write(data);
req.end();