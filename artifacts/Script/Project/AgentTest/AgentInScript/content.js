/*
    This code snippet executes an AI Agents.
*/


const opts = {
  // Required: Set the input text
  input: "Explain the saying 'A hog never jumps over a fence.'",

  // Optional: Set variables
  variables: {
    var1: "hello",
  },

  // Optional: Set the user
  user: {
    id: req.user.id,
  },

};

try {
  // Execute the agent
  const response = await agents.MyNewAgent(opts);

  // Log response data
  log.info("AI response: ", response);
} catch (error) {
  log.error("Error in request: ", error);
  return fail();
}
