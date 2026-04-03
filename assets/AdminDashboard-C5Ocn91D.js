import{c as t,j as a,N as c,L as d}from"./index-eV6joe4K.js";import{u as o}from"./useAuth-BRk097Jd.js";import{L as s,b as h}from"./Layout-bE0d043F.js";import{A as m}from"./award-DUv31eXn.js";import{H as x}from"./handshake-DLfOPH_I.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=t("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=t("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=t("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=t("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]),f=[{label:"الصفحة الرئيسية",path:"/admin/settings",icon:u},{label:"المبادرات",path:"/admin/activities",icon:p},{label:"أعضاء الفريق",path:"/admin/team",icon:g},{label:"معرض الصور",path:"/admin/gallery",icon:y},{label:"الإنجازات",path:"/admin/achievements",icon:m},{label:"الشراكات",path:"/admin/partnerships",icon:x}],M=()=>{const{user:i,isAdmin:l,loading:r,signOut:n}=o();return r?a.jsx(s,{children:a.jsx("div",{className:"text-center py-20",children:"جاري التحميل..."})}):!i||!l?a.jsx(c,{to:"/login",replace:!0}):a.jsx(s,{children:a.jsxs("div",{className:"container mx-auto px-4 py-10",children:[a.jsxs("div",{className:"flex items-center justify-between mb-8",children:[a.jsx("h1",{className:"text-3xl font-bold text-foreground",children:"لوحة التحكم"}),a.jsxs("button",{onClick:n,className:"flex items-center gap-2 text-destructive hover:opacity-80 font-medium",children:[a.jsx(h,{className:"h-4 w-4"}),"تسجيل خروج"]})]}),a.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:f.map(e=>a.jsxs(d,{to:e.path,className:"bg-card rounded-xl shadow-card p-6 text-center hover:shadow-elevated transition-shadow",children:[a.jsx(e.icon,{className:"h-10 w-10 text-primary mx-auto mb-3"}),a.jsx("h3",{className:"text-lg font-bold text-foreground",children:e.label})]},e.path))})]})})};export{M as default};
