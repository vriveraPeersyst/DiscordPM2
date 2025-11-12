/** @type {BaseCommand} */
module.exports = {
    verify: async function (message) {
        return /^pm2 stoplog .+/.test(message.content);
    },
    run: async function (message) {
        let tokens = message.content.split(/ /g);
        const channels = [...message.mentions.channels.values()];
        tokens = tokens.filter(t => !channels.some(ch => t.includes(ch.id)));
        let name = tokens.slice(2).join(" ").trim().toUpperCase();

        if (this.logPipes[name]) {
            delete this.logPipes[name];
            await message.reply(`Stopped piping process \`${name}\` output.`);
        } else {
            await message.reply(`No active log pipe for process \`${name}\`.`);
        }
    }
};
