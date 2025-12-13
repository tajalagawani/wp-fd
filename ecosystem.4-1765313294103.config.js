module.exports = {
  "apps": [
    {
      "name": "deployment-4-1765313294103",
      "script": "npm",
      "args": "start",
      "cwd": "/Users/tajnoah/Downloads/ai-desktop/storage/repositories/wp-fd",
      "env": {
        "PORT": "3058",
        "NODE_ENV": "development"
      },
      "instances": 1,
      "exec_mode": "fork",
      "autorestart": true,
      "watch": false,
      "max_memory_restart": "512M",
      "error_file": "/Users/tajnoah/Downloads/ai-desktop/storage/logs/4-1765313294103-error.log",
      "out_file": "/Users/tajnoah/Downloads/ai-desktop/storage/logs/4-1765313294103-out.log"
    }
  ]
}