{
    description = "Flake for personal site";

    inputs = {
        nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-unstable";
        naersk.url = "github:nix-community/naersk";
    };
    outputs = { self, nixpkgs, naersk }: 
    let 
        pkgs = nixpkgs.legacyPackages."x86_64-linux";
        naerskLib = pkgs.callPackage naersk {};
    in
    {
        packages."x86_64-linux".default = naerskLib.buildPackage {
            src = ./.;
            buildInputs = with pkgs; [ ];
            nativeBuildInputs = [pkgs.pkg-config];
        };
        devShells."x86_64-linux".default = pkgs.mkShell {
            buildInputs = with pkgs; [
                cargo rustc sqlx-cli
            ];
            nativeBuildInputs = [pkgs.pkg-config];
            env.RUST_SRC_PATH = "${pkgs.rust.packages.stable.rustPlatform.rustLibSrc}";
        };

    };
}
