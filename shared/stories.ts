const posts = import.meta.glob('../src/stories/*.md', {eager:true})
export const stories = Object.entries(posts).map(([file,entry]:[string,any])=>{
 const slug=file.split('/').pop()!.slice(0,-3)
 return {...entry.frontmatter,slug,href:'/journal/'+slug+'/',Content:entry.Content}
}).sort((a,b)=>b.date.localeCompare(a.date))
export const blog=import.meta.env.PUBLIC_BLOG_URL || 'http://127.0.0.1:4322'
export const campaign=import.meta.env.PUBLIC_CAMPAIGN_URL || 'http://127.0.0.1:4321'
