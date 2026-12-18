function status(request, response) {
  return response.status(200).send("Hello, World");
}

export default status;
