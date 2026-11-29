import {readFile,writeFile} from 'node:fs/promises';
const ios=new URL('ios/App/App/Info.plist',import.meta.url);
try {
 let text=await readFile(ios,'utf8');
 text=text.replace(/<key>UIBackgroundModes<\/key>\s*<array>[\s\S]*?<\/array>/g,"");
 text=text.replace(/<\/dict>\s*<\/plist>/,'<key>UIBackgroundModes</key><array><string>audio</string></array>\n</dict>\n</plist>');
 await writeFile(ios,text);
} catch(error){if(error.code!=='ENOENT')throw error;}
const android=new URL('android/app/src/main/AndroidManifest.xml',import.meta.url);
try {
 let text=await readFile(android,'utf8');
 for(const name of ['FOREGROUND_SERVICE','FOREGROUND_SERVICE_MEDIA_PLAYBACK','WAKE_LOCK'])if(!text.includes('android.permission.'+name+'"'))text=text.replace('</manifest>','<uses-permission android:name="android.permission.'+name+'" />\n</manifest>');
 await writeFile(android,text);
} catch(error){if(error.code!=='ENOENT')throw error;}
