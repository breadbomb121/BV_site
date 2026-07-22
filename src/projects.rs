use std::{collections::HashMap, fs::read_to_string, path::{Path, PathBuf}};
use fronma::parser::parse;
use serde::Deserialize;


#[derive(Debug, Clone, Deserialize)]
pub struct ProjectFrontmatter {
    pub title: String,
    pub slug: String,
    pub summary: String,
    pub tags: Vec<String>,
    pub featured: bool,
}
pub fn get_frontmatter(dir: impl AsRef<Path>) -> Vec<ProjectFrontmatter> {
    let mut projects = vec![];
    for entry in walkdir::WalkDir::new(dir) {
        let entry = entry.unwrap();

        if entry.path().extension().and_then(|e| e.to_str()) != Some("md") {
            continue;
        }

        let text = read_to_string(entry.path()).unwrap();

        let frontmatter: ProjectFrontmatter = parse::<ProjectFrontmatter>(&text).unwrap().headers;

        projects.push(frontmatter);
    }
    projects

}
pub fn get_pages(dir: impl AsRef<Path>) -> HashMap<String, PathBuf> {
    let mut hashmap = HashMap::new();
    for entry in walkdir::WalkDir::new(dir) {
        let entry = entry.unwrap();

        if entry.path().extension().and_then(|e| e.to_str()) != Some("md") {
            continue;
        }

        let text = read_to_string(entry.path()).unwrap();

        let frontmatter: ProjectFrontmatter = parse::<ProjectFrontmatter>(&text).unwrap().headers;

        hashmap.insert(frontmatter.slug.clone(), entry.path().to_owned());

    }
    hashmap
}


