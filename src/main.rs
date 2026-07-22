mod templates;
mod projects;

mod graph;

use std::collections::HashMap;
use std::path::PathBuf;

use actix_files as fs;
use actix_web::{App, HttpServer, web};
use actix_web::middleware::Logger;
use env_logger::Env;

use crate::projects::get_pages;

#[derive(Clone)]
struct AppState {
    projects: HashMap<String, PathBuf>
}



#[actix_web::main]
async fn main() -> std::io::Result<()> {

    env_logger::init_from_env(Env::default().default_filter_or("info"));


    HttpServer::new(|| {
        let projects = get_pages("./projects");

        let state = web::Data::new(AppState {projects});
        
        App::new()
            .wrap(Logger::default())
            .wrap(Logger::new("%a"))
            .app_data(state.clone())

            .service(fs::Files::new("/static", "./static").show_files_listing())
            //Template pages
            .service(templates::home) 
            .service(templates::project_page)
            .service(templates::lab)
    })
        .bind(("127.0.0.1", 8080))?
        .run()
        .await
}
