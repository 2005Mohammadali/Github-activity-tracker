const { error } = require("console");
const fs = require("fs");
// const path = require('path');

const url = "https://api.github.com/users/";


function githubUserActivity(username) {
    const req = new Request(`${url}${username}/events`);
    fetch(req)
        .then(res => {
            if (!res.ok) {
                throw new Error("HTTP Error " + res.status);
            }
            return res.json();
        })
        .then(data => {
            const userData = data;
            let noOfCommits = 2; // write logic to count no of commits
            console.log(`Recent activity of ${username}:`);
            for(let i = 0; i < 5; i++) {
                if (userData[i].type == "PushEvent") {
                    console.log(`  - Pushed ${noOfCommits} commits to ${userData[i].repo.name} on ${userData[i].created_at}`);
                } 
                if(userData[i].type == "PullRequestEvent"){
                    console.log(`  - Opened new issue in ${userData[i].repo.name} on ${userData[i].created_at}`);
                } 
                if(userData[i].type == "IssueCommentEvent"){
                    console.log(`  - Starred repository ${userData[i].repo.name} on ${userData[i].created_at}`);
                }
                if(userData[i].type == "IssuesEvent"){
                    console.log(`  - Starred repository ${userData[i].repo.name} on ${userData[i].created_at}`);
                }
            }
        })
        .catch(error => {
            console.error(error);
        })
}

function main() {
    let args = process.argv;
    let command = args.slice(2);
    switch (command[0]) {
        case command[0]:
            githubUserActivity(command[0]);
            break;
    
        default:
            console.log("Please enter valid username...");
            console.log("USAGE\n<username>  -  Gives recent activity of user on github");
            break;
    }
}

main();