import {test,expect} from '@playwright/test'
test('movilidad: recorrido libre, señales y tarjeta',async({page})=>{
 test.setTimeout(90000);await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:390,height:844});await page.goto('/campanas/seguridad-vial/')
 await expect(page.locator('main.vial')).toHaveAttribute('data-scene','inicio')
 await page.getByRole('button',{name:'7 · Señales de vida'}).click()
 await page.getByRole('button',{name:'Semáforo',exact:true}).click()
 await page.getByRole('button',{name:'Verde',exact:true}).click()
 await expect(page.getByRole('button',{name:'Verde',exact:true})).toHaveAttribute('aria-pressed','true')
 await expect(page.getByRole('navigation',{name:'Hitos del recorrido'}).getByRole('button')).toHaveCount(8)
 await page.getByRole('button',{name:'Continuar recorrido'}).click()
 await expect(page.locator('main.vial')).toHaveAttribute('data-scene','destino')
 await expect(page.locator('.vial-quiz')).toHaveCount(0)
 await expect(page.locator('.vial-footer-side')).toHaveText('8 de 8 hitos')
 await page.getByRole('button',{name:'Elegir tres al azar'}).click()
 await expect(page.locator('.vial-chips [aria-pressed=true]')).toHaveCount(3)
 await page.getByRole('button',{name:'Crea tu tarjeta'}).click()
 await page.getByLabel('Nombre o apodo (opcional)').fill('Camilo Zaque')
 await page.getByRole('button',{name:'Revelar mi tarjeta'}).click()
 await expect(page.locator('.ciu-deck-stack img')).toBeVisible({timeout:30000})
 await page.locator('.ciu-deck-nav button[aria-haspopup=dialog]').click()
 await expect(page.locator('.ciu-catalog img')).toHaveCount(10,{timeout:60000})
 await expect(page.locator('.ciu-catalog img[data-overflow=false]')).toHaveCount(10)
 expect(await page.locator('.ciu-catalog img').evaluateAll(nodes=>nodes.every(n=>Number(n.getAttribute('data-contrast'))>=4.5))).toBeTruthy()
 await page.keyboard.press('Escape')
 await expect(page.getByRole('button',{name:'PNG',exact:true})).toBeEnabled()
})
test('movilidad: colección pública y portada',async({page,request})=>{
 test.setTimeout(90000);await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/campanas/seguridad-vial/')
 await page.getByRole('button',{name:'Compartir campaña'}).click()
 await expect(page.locator('.ciu-thumbs img')).toHaveCount(8,{timeout:60000})
 await expect(page.locator('.ciu-thumbs img[data-overflow=false]')).toHaveCount(8)
 expect(await page.locator('.ciu-thumbs img').evaluateAll(nodes=>nodes.every(n=>Number(n.getAttribute('data-contrast'))>=4.5))).toBeTruthy()
 await expect(page.getByRole('button',{name:'Colección ZIP'})).toBeEnabled()
 expect((await request.get('/assets/social/seguridad-vial-v1.jpg')).ok()).toBeTruthy()
})

test('movilidad: auditoría de contraste y cajas de texto en las diez tarjetas',async({page})=>{
 test.setTimeout(120000)
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/campanas/seguridad-vial/')
 const results=await page.evaluate(async()=>{
  const modulePath='/src/vial/postcards.ts'
  const {personalPiece}=await import(modulePath)
  const cases=[{name:'',ids:[0]},{name:'María Fernanda de los Ángeles Rodríguez Pérez',ids:[2,3,4]},{name:'Camilo',ids:[1,5]}]
  const output:{style:number;name:string;overflow:boolean;contrast:number;width:number;height:number}[]=[]
  for(let style=0;style<10;style++)for(const sample of cases){
   const piece=await personalPiece(style,sample.name,sample.ids)
   const bitmap=await createImageBitmap(piece.file)
   output.push({style,name:sample.name,overflow:piece.overflow,contrast:piece.minContrast,width:bitmap.width,height:bitmap.height})
   bitmap.close()
  }
  return output
 })
 expect(results).toHaveLength(30)
 for(const item of results){
  expect(item.overflow,'Desbordamiento '+JSON.stringify(item)).toBe(false)
  expect(item.contrast,'Contraste '+JSON.stringify(item)).toBeGreaterThanOrEqual(4.5)
  expect([item.width,item.height]).toEqual([1080,1350])
 }
})

test('movilidad: acceso directo al destino sin preguntas ni respuestas guardadas',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/campanas/seguridad-vial/')
 await page.getByRole('button',{name:'8 · Llegamos juntos'}).click()
 await expect(page.locator('main.vial')).toHaveAttribute('data-scene','destino')
 await expect(page.getByRole('button',{name:'Crea tu tarjeta'})).toBeEnabled()
 await page.getByRole('button',{name:'Escena anterior'}).click()
 await expect(page.locator('main.vial')).toHaveAttribute('data-scene','senalizacion')
 await page.getByRole('button',{name:'Continuar recorrido'}).click()
 await expect(page.locator('main.vial')).toHaveAttribute('data-scene','destino')
 expect(await page.evaluate(()=>localStorage.getItem('narrux:vial:answers'))).toBeNull()
})
