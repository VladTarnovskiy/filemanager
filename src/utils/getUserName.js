export const getUsernameArg = () => {
  const variable = process.argv.slice(2)[0];
  let username = "username";

  console.log(variable);
  if (variable) {
    username = variable.split("=")[1];
  }

  return username;
};
