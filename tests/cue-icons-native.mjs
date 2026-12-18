import {createRequire} from 'node:module';
import {cueIconRegressions} from './cue-icons-browser.mjs';
const engine=process.env.STEMTAPE_BROWSER||'firefox';
const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await pw[engine].launch({headless:true});
try{
 console.log(`${engine} ${browser.version()}`);
 await cueIconRegressions(browser,process.env.BASE_URL||'http://127.0.0.1:8080/');
}finally{await browser.close();}
