
document.querySelectorAll('p').forEach(p => {
    p.innerHTML = p.innerHTML.replace(/^(\s*\d+)/ , '<span style="color: #6ec1e4; font-weight: bold;">$1</span>');
});