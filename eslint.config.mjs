import next from "eslint-config-next/core-web-vitals";

const config = [
  { ignores: [".next/**", "node_modules/**", "prisma/generated/**"] },
  ...next,
];

export default config;
