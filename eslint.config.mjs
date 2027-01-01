import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
    ...nextVitals,
    {
        files: [
            'src/app/**/opengraph-image.tsx',
            'src/app/page.tsx',
            'src/components/mdx/media-container.tsx',
            'src/components/section/work-section.tsx',
        ],
        rules: {
            '@next/next/no-img-element': 'off',
        },
    },
    globalIgnores([
        '.next/**',
        'out/**',
        'build/**',
        'next-env.d.ts',
        '.content-collections/**',
        'public/sw.js',
    ]),
])

export default eslintConfig
