import { test, expect } from '@playwright/test'
import qrcode from '../../src/vendor/qrcode.mjs'

test('carrusel público: ocho imágenes, logos, navegación y descargas',async({page})=>{
 test.setTimeout(90000)
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.setViewportSize({width:390,height:700})
 await page.goto('/campanas/prevencion-polvora/')
 await page.getByRole('button',{name:'Continuar recorrido'}).click()
 const trigger=page.getByRole('button',{name:'Compartir campaña'})
 await trigger.click()
 const dialog=page.getByRole('dialog',{name:'Comparte la campaña.'})
 await expect(dialog).toBeVisible()
 await expect(dialog.locator('.pol-social-counter strong')).toHaveText('02 / 08')
 await expect(dialog.locator('.pol-social-thumbs img')).toHaveCount(8,{timeout:60000})
 await expect(dialog.getByRole('button',{name:/Participar/})).toHaveCount(0)
 await expect(dialog.getByRole('button',{name:'Compartir las 8 imágenes'})).toBeEnabled()
 for(let i=0;i<8;i++){
  await dialog.locator('.pol-social-thumbs button').nth(i).click()
  const img=dialog.locator('.pol-social-picture img')
  await expect(img).toHaveAttribute('data-overflow','false')
  await expect.poll(()=>img.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth===1080&&el.naturalHeight===1350)).toBeTruthy()
  const colored=await img.evaluate((el:HTMLImageElement)=>{const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;const c=canvas.getContext('2d')!;c.drawImage(el,0,0);return [120,575].map(x=>{const data=c.getImageData(x,1215,385,118).data;let count=0;for(let j=0;j<data.length;j+=4)if(data[j]<200||data[j+1]<200||data[j+2]<200)count++;return count})})
  expect(colored.every(n=>n>500)).toBeTruthy()
  if(i===7){
   // Verificar todos los módulos del QR en el JPG real, no solo que exista un dibujo.
   const qr=qrcode(0,'Q');qr.addData('https://ddhh-experience.netlify.app/campanas/prevencion-polvora/','Byte');qr.make()
   const modules=qr.getModuleCount(),cell=Math.floor(280/(modules+8)),size=(modules+8)*cell
   const expected=Array.from({length:modules},(_,row)=>Array.from({length:modules},(_,col)=>qr.isDark(row,col)))
   const actual=await img.evaluate((el:HTMLImageElement,{modules,cell,x,y})=>{
    const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;const c=canvas.getContext('2d')!;c.drawImage(el,0,0)
    const dark=(row:number,col:number)=>{const p=c.getImageData(x+Math.floor((col+4.5)*cell),y+Math.floor((row+4.5)*cell),1,1).data;return p[0]+p[1]+p[2]<384}
    return {matrix:Array.from({length:modules},(_,r)=>Array.from({length:modules},(_,col)=>dark(r,col))),quiet:Array.from({length:modules+8},(_,k)=>!dark(-2,k-4)&&!dark(modules+1,k-4)&&!dark(k-4,-2)&&!dark(k-4,modules+1)).every(Boolean)}
   },{modules,cell,x:740+Math.floor((280-size)/2),y:817+Math.floor((280-size)/2)})
   expect(actual.matrix).toEqual(expected);expect(actual.quiet).toBeTruthy()
  }
 }
 const individual=page.waitForEvent('download');await dialog.getByRole('button',{name:'Descargar JPG'}).click();expect((await individual).suggestedFilename()).toBe('Gacheta-sin-polvora-08-cierre.jpg')
 const collection=page.waitForEvent('download');await dialog.getByRole('button',{name:'Descargar colección ZIP'}).click()
 const zip=await collection;expect(zip.suggestedFilename()).toBe('Gacheta-sin-polvora-carrusel.zip')
 const stream=await zip.createReadStream();const chunks:Buffer[]=[];for await(const chunk of stream!)chunks.push(Buffer.from(chunk));const bytes=Buffer.concat(chunks)
 expect(bytes.readUInt32LE(bytes.length-22)).toBe(0x06054b50);expect(bytes.readUInt16LE(bytes.length-12)).toBe(8)
 const centralNames:string[]=[];let offset=bytes.readUInt32LE(bytes.length-6)
 for(let i=0;i<8;i++){expect(bytes.readUInt32LE(offset)).toBe(0x02014b50);const nameLength=bytes.readUInt16LE(offset+28);centralNames.push(bytes.subarray(offset+46,offset+46+nameLength).toString());offset+=46+nameLength+bytes.readUInt16LE(offset+30)+bytes.readUInt16LE(offset+32)}
 expect(centralNames).toEqual(['bienvenida','prevencion','infancia','animales','convivencia','emergencias','celebracion','cierre'].map((n,i)=>'Gacheta-sin-polvora-'+String(i+1).padStart(2,'0')+'-'+n+'.jpg'))
 await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);await expect(trigger).toBeFocused()
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','risk')
})

test('compartir desde participación abre el cierre con QR, sin modificar la escena',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/campanas/prevencion-polvora/')
 await page.getByRole('button',{name:'07 · Participar'}).click()
 await page.getByRole('button',{name:'Compartir campaña'}).click()
 const dialog=page.getByRole('dialog',{name:'Comparte la campaña.'})
 await expect(dialog.locator('.pol-social-counter strong')).toHaveText('08 / 08')
 await expect(dialog.locator('.pol-social-picture img')).toHaveAttribute('alt',/Celebremos la vida/)
 await dialog.getByRole('button',{name:'Imagen anterior'}).click()
 await expect(dialog.locator('.pol-social-counter strong')).toHaveText('07 / 08')
 await dialog.getByRole('button',{name:'Imagen siguiente'}).click()
 await dialog.getByRole('button',{name:'Imagen siguiente'}).click()
 await expect(dialog.locator('.pol-social-counter strong')).toHaveText('01 / 08')
 await page.keyboard.press('Escape')
 await expect(page.locator('main')).toHaveAttribute('data-pol-scene','pledge')
 await page.getByRole('button',{name:'Crea tu tarjeta'}).click()
 await page.getByRole('button',{name:'Compartir campaña'}).click()
 await expect(dialog.locator('.pol-social-counter strong')).toHaveText('08 / 08')
})
