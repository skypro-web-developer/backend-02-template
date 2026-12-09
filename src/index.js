const http = require("http");
const getUsers = require("./modules/users");

const PORT = process.env.PORT || 3003;
const HOST = "127.0.0.1";

const sendText = (response, statusCode, text) => {
  response.statusCode = statusCode;
  response.setHeader("Content-Type", "text/plain; charset=utf-8");
  response.end(text);
};

const sendJson = (response, statusCode, json) => {
  response.statusCode = statusCode;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.end(json);
};

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${HOST}`);
  const params = url.searchParams;
  const keys = [...params.keys()];

  // Нет параметров
  if (keys.length === 0) {
    return sendText(response, 200, "Hello, World!");
  }

  // ?hello=<name>
  if (keys.length === 1 && params.has("hello")) {
    const name = params.get("hello");

    if (!name) {
      return sendText(response, 400, "Enter a name");
    }

    return sendText(response, 200, `Hello, ${name}.`);
  }

  // ?users
  if (keys.length === 1 && params.has("users")) {
    try {
      const users = getUsers();
      return sendJson(response, 200, users);
    } catch (error) {
      return sendText(response, 500, "");
    }
  }

  // Любые другие параметры
  return sendText(response, 500, "");
});

server.listen(PORT, HOST, () => {
  console.log(`Сервер запущен: http://${HOST}:${PORT}`);
});
