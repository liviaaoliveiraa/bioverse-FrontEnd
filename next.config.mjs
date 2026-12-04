import { fileURLToPath } from 'node:url';

const nextConfig = {
    reactCompiler: true,
    turbopack: {
        root: fileURLToPath(new URL('.', import.meta.url)),
    },
};

export default nextConfig;
