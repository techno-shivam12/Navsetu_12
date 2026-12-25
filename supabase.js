const SUPABASE_URL = "https://vqfqjbtzmynmloeqnsgp.supabase.co";

const SUPABASE_KEY = "sb_publishable_VjS6OCfAp0vb0K8b24JBGA_ZKFh5s8y";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase connected successfully!");