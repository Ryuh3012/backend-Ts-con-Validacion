import { definePrismaConfig } from '@prisma/cli-engine'

export default definePrismaConfig({
  orm: {
    adapter: {
      provider: 'sqlite',
    },
    family: {
      name: 'sqlite',
    },
    target: {
      provider: 'prisma-client-js',
    },
  },
})