M.R. FILMS - NETLIFY DEPLOY PACKAGE

Is ZIP mein:
- index.html: aapki original website, Netlify function endpoint ke saath configured
- netlify/functions/submit.mjs: secure server-side bridge jo application ko Google Apps Script doPost tak bhejta hai
- netlify.toml: Netlify configuration

IMPORTANT:
1. Netlify par is project ko GitHub repository se deploy karein ya Netlify CLI se deploy karein.
   Sirf static drag-and-drop/manual deploy se serverless function deploy na ho, to application form ka submit kaam nahi karega.
2. Apps Script Web App deployment ko public visitors ke liye accessible rakhein (Anyone/anonymous access, if available) aur Execute as Me.
3. Apps Script Code.gs mein doPost aur submitApplication functions maujood hone chahiye.
4. Google Sheet access/authorization Apps Script owner account se pehle authorize karein.
5. Netlify deploy ke baad Netlify site URL par test application bhejein aur Google Sheet mein row check karein.
6. Test successful hone ke baad Netlify > Domain management > Add a domain mein mrfilms.art add karein. Netlify jo DNS records de, wahi Hostinger DNS zone mein set karein. Purane DNS records ko bina samjhe delete na karein.
7. Domain DNS propagate hone aur Netlify HTTPS certificate issue hone mein kuch samay lag sakta hai.

SECURITY:
Apps Script URL is package's server function mein hai, browser HTML mein nahi. Is URL ko public chat/posts mein share na karein.
