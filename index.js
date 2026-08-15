#! /usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');

program.command("test")
    .description("This is a test command")
    .action(testFunc);
program.parse()

program
    .command("aab-info")
    .description("Get app size and cold start time from an .aab file")
    .argument("<aab-file>", "Path to the .aab file")
    .action(aabInfo);

function aabInfo(aabPath) {
    const fs = require('fs');

    if (!fs.existsSync(aabPath)) {
        console.error(chalk.red(`Error: File ${aabPath} not found.`));
        process.exit(1);
    }

    const stats = fs.statSync(aabPath);
    const sizeKB = (stats.size / 1024).toFixed(2);
    const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);

    console.log(chalk.blue('App Size:'));
    console.log(`  KB: ${sizeKB}`);
    console.log(`  MB: ${sizeMB}`);

    console.log('\n' + chalk.blue('Cold Start Time:'));
    console.log(chalk.yellow('Note: Cold start time requires an emulator/device with adb.'));
    console.log('To measure, run: adb shell monkey -p <package> -c android.intent.category.LAUNCHER 1');
}

function testFunc() {
   console.log("sample command");
}

module.exports = testFunc;