import {profile} from '../data/profile';
const esc=(s:string)=>s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
export function makeVCard(){return ['BEGIN:VCARD','VERSION:3.0',`FN:${esc(profile.name)}`,`N:Raikwar;Piyush Shailendra Kumar;;;`,`TITLE:${esc(profile.role)}`,'ORG:TCSL',`TEL;TYPE=CELL:${profile.phone}`,`EMAIL;TYPE=INTERNET:${profile.email}`,`URL:${profile.linkedin}`,`URL:${profile.github}`,'END:VCARD'].join('\r\n')+'\r\n'}
export function downloadVCard(){const blob=new Blob([makeVCard()],{type:'text/vcard;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Piyush-Raikwar.vcf';a.click();URL.revokeObjectURL(url)}
