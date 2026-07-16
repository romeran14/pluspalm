module.exports = {
  apps: [
    {
      name: 'wg-web',
      cwd: '/home/master/applications/tpvdagcvvx/public_html',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000',
      exec_mode: 'fork',
      instances: 1,

      env: {
        NODE_ENV: 'production',
        NEXT_PUBLIC_MAIN_DOMAIN: 'https://www.pluspalm.com',
        NEXT_PUBLIC_API_URL: 'https://api.pluspalm.com/api/contact'
      },

      autorestart: true,
      watch: false,

      max_memory_restart: '600M',
      restart_delay: 3000,
      kill_timeout: 5000,

      out_file: './logs/out.log',
      error_file: './logs/error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
    },
  ],
}
