/** @type {BaseCommand} */
module.exports = {
    verify: async function(message) {
        return /^pm2 stop .+/.test(message.content);
    },
    run: async function(message) {
        let name = message.content.slice(9).trim();

        if (~~name == name) name = ~~name;

        this.pm2.stop(name, error => {
            if (error) {
                message.reply(`Error: ${error.message}`);
            } else {
                message.reply(`Process **${name}** stopped!`);
            }
        });
    }
}
