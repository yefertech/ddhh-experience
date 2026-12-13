import {test,expect} from '@playwright/test'
test('prevención: tarjeta en tablero, recorrido y compromiso',async({page,request})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.setViewportSize({width:390,height:844})
 await page.goto('/')
 await page.getByRole('link',{name:'Abrir Celebra sin pólvora'}).click()
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','welcome')
 for(let i=0;i<7;i++)await page.getByRole('button',{name:'Continuar recorrido'}).click()
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','pledge')
 await expect(page.locator('.pol-choices button[aria-pressed=true]')).toHaveCount(3)
 await page.getByRole('button',{name:'Crea tu tarjeta'}).click()
 await page.getByRole('button',{name:'Continuar sin nombre'}).click()
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','closing')
 const pending=page.waitForEvent('download')
 await page.getByRole('button',{name:'Descargar PNG'}).click()
 expect((await pending).suggestedFilename()).toBe('Gacheta-sin-polvora.png')
 await page.getByRole('link',{name:'Volver a las experiencias'}).click()
 await expect(page.locator('.portal-campaign')).toHaveCount(2)
 const html=await (await request.get('/campanas/prevencion-polvora/')).text()
 expect(html).toContain('polvora-gacheta-v2.jpg')
})

test('nueva colección: diez diseños, logos, exportación y pausa',async({page,request})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.setViewportSize({width:320,height:640})
 await page.goto('/campanas/prevencion-polvora/')
 await expect(page.locator('.pol-art--welcome img')).toHaveAttribute('src',/farol\.webp$/)
 await expect(page.getByAltText('Alcaldía Municipal de Gachetá')).toHaveCount(0)
 await expect(page.locator('.pol-draw').first()).toHaveCSS('animation-name','none')
 await page.getByRole('button',{name:'Continuar recorrido'}).click()
 await expect(page.locator('.pol-art--risk img')).toHaveCount(0)
 await expect(page.getByText('Prevenir es proteger.')).toBeVisible()
 for(let i=0;i<6;i++)await page.getByRole('button',{name:'Continuar recorrido'}).click()
 await page.getByRole('button',{name:'Crea tu tarjeta'}).click()
 await page.getByRole('button',{name:'Continuar sin nombre'}).click()
 await expect(page.getByRole('img',{name:/Tarjeta Farol.*logos/})).toBeVisible()
 await expect(page.getByRole('button',{name:'Descargar PNG'})).toBeEnabled()
 await page.getByRole('button',{name:/Farol · 1\/10/}).click()
 const modal=page.getByRole('dialog',{name:/Encuentra tu estilo/})
 await expect(modal.locator('[aria-pressed]')).toHaveCount(10)
 await modal.getByRole('button',{name:'Ver diseño Postal'}).click()
 await expect(modal).toHaveCount(0)
 await expect(page.locator('.pol-gallery')).toHaveAttribute('data-card-style','postal')
 const pending=page.waitForEvent('download');await page.getByRole('button',{name:'Descargar PNG'}).click()
 expect((await pending).suggestedFilename()).toBe('Gacheta-sin-polvora-postal.png')
 for(let i=0;i<9;i++){await page.getByRole('button',{name:'Diseño siguiente'}).click();await expect(page.getByRole('button',{name:'Descargar PNG'})).toBeEnabled()}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
 for(const name of ['farol','prevencion','infancia','animales','mayores','emergencia','celebracion','familia','compromiso']){const result=await request.get('/assets/polvora/'+name+'.webp');expect(result.ok()).toBeTruthy();expect((await result.body()).length).toBeLessThan(220000)}
 expect((await request.get('/assets/social/polvora-gacheta-v2.jpg')).ok()).toBeTruthy()
})

test('persistencia local: elección, nombre y estilo sobreviven a otra pestaña',async({page,context})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/campanas/prevencion-polvora/')
 await page.getByRole('button',{name:'07 · Participar'}).click()
 await expect(page.locator('.pol-choices button[aria-pressed=true]')).toHaveCount(3)
 await page.getByRole('button',{name:'Crea tu tarjeta'}).click()
 await page.getByLabel('Tu nombre o apodo').fill('Camilo')
 await page.getByRole('button',{name:'Revelar mi tarjeta'}).click()
 await expect(page.getByRole('button',{name:'Descargar PNG'})).toBeEnabled()
 await page.getByRole('button',{name:'Diseño siguiente'}).click()
 const style=await page.locator('.pol-gallery').getAttribute('data-card-style')
 const selected=await page.evaluate(()=>localStorage.getItem('narrux:polvora:commitments:v1'))
 const second=await context.newPage();await second.emulateMedia({reducedMotion:'reduce'})
 await second.goto('/campanas/prevencion-polvora/')
 await second.getByRole('button',{name:'07 · Participar'}).click()
 expect(await second.evaluate(()=>localStorage.getItem('narrux:polvora:commitments:v1'))).toBe(selected)
 await second.getByRole('button',{name:'Crea tu tarjeta'}).click()
 await expect(second.getByLabel('Tu nombre o apodo')).toHaveCount(0)
 await expect(second.locator('.pol-gallery')).toHaveAttribute('data-card-style',style!)
 expect(await second.evaluate(()=>localStorage.getItem('narrux:polvora:signature:v1'))).toBe('Camilo')
 await second.getByRole('button',{name:'Cambiar nombre'}).click()
 await second.getByRole('button',{name:'Continuar sin nombre'}).click()
 expect(await second.evaluate(()=>localStorage.getItem('narrux:polvora:signature:v1'))).toBe('')
})

test('las diez composiciones generan imágenes distintas, texto dentro de caja y logos visibles',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/campanas/prevencion-polvora/')
 await page.getByRole('button',{name:'07 · Participar'}).click()
 await page.getByRole('button',{name:'Crea tu tarjeta'}).click()
 await page.getByLabel('Tu nombre o apodo').fill('María Alejandra Fernández López')
 await page.getByRole('button',{name:'Revelar mi tarjeta'}).click()
 const pictures=new Set<string>()
 for(let n=0;n<10;n++){
  await expect(page.getByRole('button',{name:'Descargar PNG'})).toBeEnabled()
  const data=await page.locator('.pol-card-stack canvas').evaluate((element:HTMLCanvasElement)=>{
   const ctx=element.getContext('2d')!;const logoRegion=ctx.getImageData(120,1215,840,118).data;let colored=0;for(let i=0;i<logoRegion.length;i+=4){if(logoRegion[i]<215||logoRegion[i+1]<215||logoRegion[i+2]<215)colored++}
   return {image:element.toDataURL('image/jpeg',.3),colored,width:element.width,height:element.height}
  })
  await expect(page.locator('.pol-card-stack canvas')).toHaveAttribute('data-text-overflow','false')
  expect(data.width).toBe(1080);expect(data.height).toBe(1350);expect(data.colored).toBeGreaterThan(500);pictures.add(data.image)
  await page.getByRole('button',{name:'Diseño siguiente'}).click()
 }
 expect(pictures.size).toBe(10)
})

test('rueda, teclado, arrastre y modal sin cambiar de escena accidentalmente',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.setViewportSize({width:1440,height:1000})
 await page.goto('/campanas/prevencion-polvora/')
 await page.mouse.move(700,400);await page.mouse.wheel(0,120)
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','risk')
 await page.keyboard.press('ArrowRight')
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','children')
 await page.getByRole('button',{name:'07 · Participar'}).click()
 await page.getByRole('button',{name:'Crea tu tarjeta'}).click()
 await page.getByRole('button',{name:'Continuar sin nombre'}).click()
 const stack=page.locator('.pol-card-stack')
 await expect(page.getByRole('button',{name:'Descargar PNG'})).toBeEnabled()
 const box=await stack.boundingBox();expect(box).not.toBeNull()
 await page.mouse.move(box!.x+box!.width*.75,box!.y+box!.height*.5);await page.mouse.down();await page.mouse.move(box!.x+box!.width*.25,box!.y+box!.height*.5,{steps:8});await page.mouse.up()
 await expect(page.locator('.pol-gallery')).toHaveAttribute('data-card-style','postal')
 await stack.focus();await page.keyboard.press('ArrowRight')
 await expect(page.locator('.pol-gallery')).toHaveAttribute('data-card-style','mosaico')
 const trigger=page.locator('.pol-style-name');await trigger.click()
 const modal=page.getByRole('dialog',{name:/Encuentra tu estilo/});await expect(modal).toBeVisible()
 await expect(modal.locator('.style-gallery-art img')).toHaveCount(10,{timeout:25000})
 await page.keyboard.press('Escape');await expect(modal).toHaveCount(0);await expect(trigger).toBeFocused()
 await trigger.click();await modal.getByRole('button',{name:'Ver diseño Refugio'}).click()
 await expect(page.locator('.pol-gallery')).toHaveAttribute('data-card-style','refugio')
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','closing')
})

test('las nueve escenas y la firma caben completas sin scroll de documento',async({page})=>{
 test.setTimeout(90000)
 await page.emulateMedia({reducedMotion:'reduce'})
 const sizes=[{width:320,height:568},{width:375,height:600},{width:390,height:700},{width:430,height:932},{width:768,height:1024},{width:1024,height:600},{width:1366,height:768},{width:844,height:390}]
 await page.goto('/campanas/prevencion-polvora/')
 for(const size of sizes){
  await page.setViewportSize(size)
  await page.evaluate(()=>localStorage.removeItem('narrux:polvora:signature:v1'))
  await page.reload()
  await page.evaluate(()=>document.fonts.ready)
  async function fits(){
   const layout=await page.evaluate(()=>{
    const footer=document.querySelector('.pol-footer')!.getBoundingClientRect()
    const copy=document.querySelector('.pol-copy,.pol-signature')!.getBoundingClientRect()
    const section=document.querySelector('.pol-content')!.getBoundingClientRect()
    return {height:document.documentElement.scrollHeight,viewport:innerHeight,width:document.documentElement.scrollWidth,viewportWidth:innerWidth,footer:footer.bottom,copyBottom:copy.bottom,sectionBottom:section.bottom}
   })
   expect(layout.height,'scroll vertical '+JSON.stringify(size)).toBeLessThanOrEqual(layout.viewport+2)
   expect(layout.width,'scroll horizontal '+JSON.stringify(size)).toBeLessThanOrEqual(layout.viewportWidth+2)
   expect(layout.footer,'pie visible '+JSON.stringify(size)).toBeLessThanOrEqual(layout.viewport+1)
   expect(layout.copyBottom,'texto completo '+JSON.stringify(size)).toBeLessThanOrEqual(layout.sectionBottom+1)
  }
  for(let i=0;i<7;i++){await fits();await page.getByRole('button',{name:'Continuar recorrido'}).click()}
  await fits();await page.getByRole('button',{name:'Crea tu tarjeta'}).click()
  await fits();await page.getByRole('button',{name:'Continuar sin nombre'}).click()
  await expect(page.getByRole('button',{name:'Descargar PNG'})).toBeEnabled()
  await fits()
  const bounds=await page.locator('.pol-card-stack').boundingBox()
  expect(bounds!.height).toBeGreaterThan(65)
 }
})

test('apertura de diciembre: se construye, se puede omitir y no cambia el recorrido',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'})
 await page.goto('/campanas/prevencion-polvora/')
 const opening=page.getByRole('button',{name:'Omitir animación de apertura'})
 await expect(opening).toBeVisible()
 await expect(opening.locator('.pol-opening-bulb')).toHaveCount(12)
 await expect(page.locator('.pol-content')).toHaveAttribute('inert','')
 await page.keyboard.press('ArrowRight')
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','welcome')
 await opening.click()
 await expect(opening).toHaveCount(0)
 await expect(page.getByRole('heading',{name:/Que brillen los recuerdos/})).toBeVisible()
 await page.getByRole('button',{name:'Continuar recorrido'}).click()
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','risk')
 await page.reload()
 await expect(opening).toBeVisible()
 await expect(opening).toHaveCount(0,{timeout:5000})
 await expect(page.getByRole('button',{name:'Continuar recorrido'})).toBeVisible()
 await page.emulateMedia({reducedMotion:'reduce'});await page.reload()
 await expect(opening).toHaveCount(0)
})

test('tarjetas: composiciones de uno, dos y tres compromisos sin cortar texto',async({page},testInfo)=>{
 test.setTimeout(90000)
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.setViewportSize({width:1366,height:768})
 await page.goto('/campanas/prevencion-polvora/')
 const variants=[{ids:[1],name:''},{ids:[1,3],name:'María Alejandra Fernández López'},{ids:[1,3,5],name:'María Alejandra Fernández López'}]
 for(const {ids,name} of variants){
  await page.evaluate(({ids,name})=>{
   localStorage.setItem('narrux:polvora:commitments:v1',JSON.stringify(ids))
   localStorage.setItem('narrux:polvora:signature:v1',name)
   localStorage.setItem('narrux:polvora:card-style:v2','farol')
  },{ids,name})
  await page.reload()
  await page.getByRole('button',{name:'07 · Participar'}).click()
  await page.getByRole('button',{name:'Crea tu tarjeta'}).click()
  const canvas=page.locator('.pol-card-stack canvas')
  for(let i=0;i<10;i++){
   await expect(page.getByRole('button',{name:'Descargar PNG'})).toBeEnabled()
   await expect(canvas).toHaveAttribute('data-text-overflow','false')
   if(ids.length===3){
    const design=await page.locator('.pol-gallery').getAttribute('data-card-style')
    // Exportación real como evidencia, sin modificar el render de producción.
    const data=await canvas.evaluate((el:HTMLCanvasElement)=>el.toDataURL('image/png').split(',')[1])
    await testInfo.attach('tarjeta-'+design,{body:Buffer.from(data,'base64'),contentType:'image/png'})
   }
   await page.getByRole('button',{name:'Diseño siguiente'}).click()
  }
 }
})

test('continuar: espera la entrada, construye el SVG y conserva la navegación',async({page})=>{
 test.setTimeout(45000)
 await page.emulateMedia({reducedMotion:'no-preference'})
 await page.setViewportSize({width:1366,height:768})
 await page.goto('/campanas/prevencion-polvora/')
 await page.getByRole('button',{name:'Omitir animación de apertura'}).click()
 const next=page.getByRole('button',{name:'Continuar recorrido'})
 // Capturar las fases sin depender de una pausa artificial de tiempo.
 for(let i=0;i<7;i++){
  await expect(next).toHaveAttribute('data-phase','waiting')
  await expect(next).toBeDisabled()
  const phases=await next.evaluate(el=>new Promise<string[]>(resolve=>{
   const seen=[el.getAttribute('data-phase')??'']
   const observer=new MutationObserver(()=>{
    const phase=el.getAttribute('data-phase')??''
    if(seen.at(-1)!==phase)seen.push(phase)
    if(phase==='ready'){observer.disconnect();resolve(seen)}
   })
   observer.observe(el,{attributes:true,attributeFilter:['data-phase']})
   if(el.getAttribute('data-phase')==='ready'){observer.disconnect();resolve(seen)}
  }))
  expect(phases).toEqual(['waiting','building','ready'])
  await expect(next).toBeEnabled()
  await expect(next.locator('.pol-continue-shape rect')).toHaveCount(2)
  await next.click()
 }
 const create=page.getByRole('button',{name:'Crea tu tarjeta'})
 await expect(create).toHaveAttribute('data-kind','card')
 await expect(create).toHaveAttribute('data-phase','waiting')
 await page.getByRole('button',{name:'Pausar animaciones'}).click()
 await expect(create).toBeEnabled()
 await expect(create).toHaveAttribute('data-phase','ready')
 await page.getByRole('button',{name:'Activar animaciones'}).click()
 await expect(create).toBeEnabled()
 await create.click()
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','closing')
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.reload()
 await expect(next).toBeEnabled()
 await expect(next).toHaveAttribute('data-phase','ready')
})
