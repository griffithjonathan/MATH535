module.exports = {
  apps: [{
    name: 'math535',
    script: 'serve',
    args: 'dist -s -l tcp://0.0.0.0:5173 -n',
    cwd: 'c:\\Users\\griff\\Projects\\MATH535',
    interpreter: 'none',
  }],
};
