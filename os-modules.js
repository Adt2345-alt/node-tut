const os = require('os');
const { uptime } = require('process');

const currentOS = {
    name: os.type(),
    release: os.release(),
    platform: os.platform(),
    uptime: os.uptime(),
}
console.log(currentOS);