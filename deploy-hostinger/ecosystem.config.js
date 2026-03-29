module.exports = {
  apps: [
    {
      name: "edubncc-api",
      script: "bash",
      args: "./start.sh",
      cwd: "/var/www/edubncc/api",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "300M",
      env: {
        NODE_ENV: "production",
        PORT: "8080",
      },
      error_file: "/var/log/edubncc/error.log",
      out_file: "/var/log/edubncc/out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
    },
  ],
};
