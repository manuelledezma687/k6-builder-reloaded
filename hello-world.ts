// import http from 'k6/http';
// import { sleep } from 'k6';

// export const options = {
//     vus: 1,
//     duration: '10s',
// }

// export default function() {
//     const res = http.get('https://api.staging.testertestarudo.com/v1/blog/public/posts?per_page=50');
//     console.log("Mi primer script en k6", res.status);
//     sleep(1);
// }