use actix_web::{HttpResponse, Responder, get, web::{self, Html}};
use askama::Template;
use fronma::parser::parse;

use crate::{AppState, projects::{ProjectFrontmatter, get_frontmatter}};


#[derive(Template)]
#[template(path = "index.html")]
struct IndexTemplate<'a> {
    header: &'a str,
    project_info: Vec<ProjectFrontmatter>
}



#[get("/")]
async fn home() -> impl Responder{
    let projects = get_frontmatter("./projects");
    let index_template = IndexTemplate { header: "Home", project_info: projects };
    Html::new( index_template.render().unwrap() )
}



#[derive(Template)]
#[template(path = "project.html")]
struct ProjectTemplate<'a> {
    header: &'a str,
    frontmatter: ProjectFrontmatter,
    content: String
}


#[get("/projects/{slug}")]
pub async fn project_page(
    app_state: web::Data<AppState>,
    slug: web::Path<String>
) -> impl Responder {
    let slug = slug.into_inner();

    let Some(path) = app_state.projects.get(&slug) else {
        return HttpResponse::NotFound().finish();
    };
    
    let project_text= std::fs::read_to_string(path).unwrap();
    let parse_result = parse::<ProjectFrontmatter>(&project_text).unwrap();
    
    let frontmatter = parse_result.headers;
    let markdown_html = markdown::to_html(&parse_result.body);
    


    let project_template = ProjectTemplate {
        header: &frontmatter.title,
        frontmatter: frontmatter.clone(),
        content: markdown_html
    };

    HttpResponse::Ok().body(project_template.render().unwrap())
}


#[derive(Template)]
#[template(path = "lab.html")]
struct LabTemplate<'a> {
    header: &'a str,
    content: String
}

#[get("/lab")]
pub async fn lab() -> impl Responder{

    let content_text = std::fs::read_to_string("content/lab.md").unwrap();
    let content = markdown::to_html(&content_text);
    let template = LabTemplate { 
        header: "Lab",
        content 
    };

    Html::new( template.render().unwrap() )
}
