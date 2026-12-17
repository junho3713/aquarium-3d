const esbuild=require('esbuild')
esbuild.buildSync({entryPoints:['src/ocean.js'],outfile:'docs/scene.js',bundle:true,format:'iife',minify:true,legalComments:'inline'})
