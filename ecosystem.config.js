module.exports = {
  apps: [{
    name: 'edmfg-website',
        script: 'npx http-server -p 4200',
    exec_mode: 'fork',
    interpreter: 'cmd',
    cwd: './',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'development',
      PORT: 4200
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 4200
    }
  }]
};