// // process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

// // const https = require("https");

// // console.log("Fetching notifications...");

// // function fetchNotifications() {
// //   return new Promise((resolve, reject) => {
// //     https.get("https://4.224.186.213/evaluation-service/notifications", (res) => {
// //       let data = "";

// //       res.on("data", chunk => data += chunk);

// //       res.on("end", () => {
// //         try {
// //           const parsed = JSON.parse(data);

// //           console.log("RAW API RESPONSE:", parsed);

// //           let notifications = [];

// //           if (Array.isArray(parsed)) {
// //             notifications = parsed;
// //           } else if (Array.isArray(parsed.notifications)) {
// //             notifications = parsed.notifications;
// //           } else if (Array.isArray(parsed.data)) {
// //             notifications = parsed.data;
// //           } else {
// //             notifications = Object.values(parsed || {}).filter(x => typeof x === "object");
// //           }

// //           resolve(notifications);
// //         } catch (err) {
// //           reject(err);
// //         }
// //       });
// //     }).on("error", reject);
// //   });
// // }

// // function getTypeWeight(type) {
// //   if (type === "Placement") return 3;
// //   if (type === "Result") return 2;
// //   return 1;
// // }

// // function getScore(n) {
// //   const time = new Date(n.Timestamp || 0).getTime();
// //   return getTypeWeight(n.Type) * 1000000000000 + time;
// // }

// // async function main() {
// //   const notifications = await fetchNotifications();

// //   console.log("TOTAL NOTIFICATIONS:", notifications.length);

// //   if (!Array.isArray(notifications)) {
// //     console.log("Still not array, forcing empty list");
// //     return;
// //   }

// //   const top10 = [];

// //   for (let n of notifications) {
// //     if (!n || !n.Type) continue;

// //     n.score = getScore(n);

// //     top10.push(n);
// //     top10.sort((a, b) => b.score - a.score);

// //     if (top10.length > 10) {
// //       top10.pop();
// //     }
// //   }

// //   console.log("\nTOP 10 PRIORITY NOTIFICATIONS:\n");

// //   top10.forEach((n, i) => {
// //     console.log(`${i + 1}. ${n.Type} | ${n.Message} | ${n.Timestamp}`);
// //   });
// // }

// // main().catch(err => {
// //   console.log("Error:", err.message);
// // });

// const https = require("https");

// const token =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzYW1hdGhhLjIybWljNzA4M0B2aXRhcHN0dWRlbnQuYWMuaW4iLCJleHAiOjE3Nzg5Mjk1MDUsImlhdCI6MTc3ODkyODYwNSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjZlZDAwNDAzLWYzYWYtNGE2OC1hZDk1LWQwZGM2MjBjYWQ1MyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InNhbWF0aGEgdmVsYWdhbmEiLCJzdWIiOiI5NWUyYmJmOS01NzJjLTRmMDEtYTUxNS04NDgxMDc2M2M0ZWUifSwiZW1haWwiOiJzYW1hdGhhLjIybWljNzA4M0B2aXRhcHN0dWRlbnQuYWMuaW4iLCJuYW1lIjoic2FtYXRoYSB2ZWxhZ2FuYSIsInJvbGxObyI6IjIybWljNzA4MyIsImFjY2Vzc0NvZGUiOiJTZkZ1V2ciLCJjbGllbnRJRCI6Ijk1ZTJiYmY5LTU3MmMtNGYwMS1hNTE1LTg0ODEwNzYzYzRlZSIsImNsaWVudFNlY3JldCI6IktyZGNmcXB3Wkd5S3BqcWUifQ.wz_0rzUTc_kuOeUY8rZFCJ4Cg8nbVcdj3v5p62hFe00";

// const options = {
//   hostname: "4.224.186.213",
//   port: 443,
//   path: "/evaluation-service/notifications",
//   method: "GET",
//   headers: {
//     Authorization: "Bearer " + token
//   },
//   rejectUnauthorized: false
// };

// console.log("Fetching notifications...");

// const req = https.request(options, (res) => {
//   let data = "";

//   res.on("data", (chunk) => {
//     data += chunk;
//   });

//   res.on("end", () => {
//   console.log("RESPONSE:");
//   console.log(data);

//   const parsed = JSON.parse(data);

//   // 👇 PASTE HERE
//   const priorityOrder = {
//     Placement: 1,
//     Result: 2,
//     Event: 3
//   };

//   parsed.notifications.sort((a, b) => {
//     return priorityOrder[a.Type] - priorityOrder[b.Type];
//   });

//   // 👇 PRINT SORTED DATA
//   console.log("\nSORTED PRIORITY NOTIFICATIONS:\n");

//   parsed.notifications.forEach((n, index) => {
//     console.log(
//       `${index + 1}. [${n.Type}] ${n.Message} - ${n.Timestamp}`
//     );
//   });
// });

// req.on("error", (error) => {
//   console.error("ERROR:", error);
// });

// req.end();

const https = require("https");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzYW1hdGhhLjIybWljNzA4M0B2aXRhcHN0dWRlbnQuYWMuaW4iLCJleHAiOjE3Nzg5Mjk1MDUsImlhdCI6MTc3ODkyODYwNSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjZlZDAwNDAzLWYzYWYtNGE2OC1hZDk1LWQwZGM2MjBjYWQ1MyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InNhbWF0aGEgdmVsYWdhbmEiLCJzdWIiOiI5NWUyYmJmOS01NzJjLTRmMDEtYTUxNS04NDgxMDc2M2M0ZWUifSwiZW1haWwiOiJzYW1hdGhhLjIybWljNzA4M0B2aXRhcHN0dWRlbnQuYWMuaW4iLCJuYW1lIjoic2FtYXRoYSB2ZWxhZ2FuYSIsInJvbGxObyI6IjIybWljNzA4MyIsImFjY2Vzc0NvZGUiOiJTZkZ1V2ciLCJjbGllbnRJRCI6Ijk1ZTJiYmY5LTU3MmMtNGYwMS1hNTE1LTg0ODEwNzYzYzRlZSIsImNsaWVudFNlY3JldCI6IktyZGNmcXB3Wkd5S3BqcWUifQ.wz_0rzUTc_kuOeUY8rZFCJ4Cg8nbVcdj3v5p62hFe00";

const options = {
  hostname: "4.224.186.213",
  port: 443,
  path: "/evaluation-service/notifications",
  method: "GET",
  headers: {
    Authorization: "Bearer " + token
  },
  rejectUnauthorized: false
};

console.log("Fetching notifications...");

const req = https.request(options, (res) => {
  let data = "";

  res.on("data", (chunk) => {
    data += chunk;
  });

  res.on("end", () => {
    const parsed = JSON.parse(data);

    const priorityOrder = {
      Placement: 1,
      Result: 2,
      Event: 3
    };

    parsed.notifications.sort((a, b) => {
      return priorityOrder[a.Type] - priorityOrder[b.Type];
    });

    console.log("\nSORTED PRIORITY NOTIFICATIONS:\n");

    parsed.notifications.slice(0, 10).forEach((n, index) => {
      console.log(`${index + 1}. [${n.Type}] ${n.Message} - ${n.Timestamp}`);
    });
  });
});

req.on("error", (error) => {
  console.error("ERROR:", error.message);
});

req.end();