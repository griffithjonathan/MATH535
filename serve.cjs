const { execSync } = require('child_process');
execSync('serve dist -s -l tcp://0.0.0.0:5173 -n', {
  cwd: __dirname,
  stdio: 'inherit',
  env: { ...process.env, PATH: 'C:\\Users\\griff\\AppData\\Roaming\\npm;C:\\Program Files\\nodejs;' + process.env.PATH },
});
