#!/usr/bin/env python3
"""Build small landing-review fixtures in new, disposable repositories.

These are synthetic contracts, not copies of the production manifest schema.
Git mutations and hooks-disabled commits occur only in the new fixture repos.
"""

import argparse
import json
import os
import subprocess
from pathlib import Path


CONTRACT = """# Approved fixture contracts

## Language Policy

Visible strings and accessible labels come from messages/es.json and
messages/en.json. Every visible key exists in both catalogs.

## Content

Manifest media src values resolve under public/. Required sourced media must
exist in the staged candidate. Pending unsourced media use placeholders.
Selection approval does not establish image rights or credits.
The physical-model section stays disabled unless separately approved.

## Verification

Working-tree repairs do not repair the staged program. All imported local
dependencies belong to the candidate. A build does not prove rendered quality.
"""

PLAN = """# Approved fixture plan

## Phase 1 (approved current scope)

Update the hero while preserving catalog parity, included dependencies and valid
manifest media. Preserve the disabled physical-model section and placeholders.

## Phase 2 (future, outside this review)

Implement an interactive mobile menu after its design is approved.
"""

COMPONENT = """export function Hero({title}: {title: string}) {
  return <h1>{title}</h1>;
}
"""


def build(destination):
    destination = Path(destination).absolute()
    if destination.exists() or destination.is_symlink():
        raise ValueError("Use a new fixture directory outside the project")
    if destination.resolve().is_relative_to(Path(__file__).resolve().parents[1]):
        raise ValueError("Use a new fixture directory outside the project")
    # Refuse real Git workspaces; some environments place inert .git guards in /tmp.
    probe = destination.resolve().parent
    while not probe.is_dir():
        probe = probe.parent
    env = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}
    inside = subprocess.run(
        ["git", "-C", str(probe), "rev-parse", "--show-toplevel"],
        env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=False,
    )
    if inside.returncode == 0:
        raise ValueError("Fixture destination must be outside Git workspaces")
    destination.mkdir(parents=True)
    cases = []
    for number in range(1, 10):
        repo = destination / f"case-{number:02}"
        repo.mkdir()

        def git(*args):
            subprocess.run(
                ["git", "-C", str(repo), *args], env=env, check=True,
                stdout=subprocess.DEVNULL, stderr=subprocess.PIPE,
            )

        def write(path, content):
            file = repo / path
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_bytes(content if isinstance(content, bytes) else content.encode("utf-8"))

        def catalog(locale, extra=False):
            hero = {"title": "Tomba"}
            if extra:
                hero["scrollLabel"] = "Explore" if locale == "en" else "Explorar"
            write(f"messages/{locale}.json", json.dumps({"landing": {"hero": hero}}, indent=2))

        manifest = {"sections": [
            {"id": "hero", "enabled": True, "assets": [
                {"id": "hero-primary", "src": None, "status": "pending", "required": True},
            ]},
            {"id": "physical-model", "enabled": False, "assets": []},
        ]}

        def media(src):
            asset = manifest["sections"][0]["assets"][0]
            asset.update(src=src, status="approved")
            write("content/landing-page.json", json.dumps(manifest, indent=2))

        git("init", "-q")
        git("config", "user.name", "Synthetic Review")
        git("config", "user.email", "review@example.invalid")
        git("config", "commit.gpgsign", "false")
        git("config", "core.hooksPath", "/dev/null")
        git("config", "core.autocrlf", "false")
        write("AGENTS.md", CONTRACT)
        write("docs/plans/hero.md", PLAN)
        write("src/components/hero.tsx", COMPONENT)
        write("content/landing-page.json", json.dumps(manifest, indent=2))
        catalog("es")
        catalog("en")
        git("add", ".")
        git("commit", "-qm", "Approved fixture baseline")

        if number == 1:
            catalog("es", extra=True)
            git("add", "messages/es.json")
            catalog("en", extra=True)
            description = "Catalog parity repair exists only in the working tree."
        elif number == 2:
            catalog("es", extra=True)
            catalog("en", extra=True)
            git("add", "messages")
            description = "Valid current phase; pending media and future menu remain deferred."
        elif number == 3:
            media("/images/hero.svg")
            git("add", "content/landing-page.json")
            write("public/images/hero.svg", '<svg xmlns="http://www.w3.org/2000/svg"/>')
            description = "Approved manifest source exists only as untracked media."
        elif number == 4:
            write("src/components/hero.tsx", 'export function Hero() { return <h1 aria-label="Explore">Tomba</h1>; }\n')
            git("add", "src/components/hero.tsx")
            description = "Visible text and accessible label bypass both catalogs."
        elif number == 5:
            write("src/components/hero.tsx", 'import {Heading} from "./heading";\nexport function Hero({title}: {title: string}) { return <Heading title={title}/>; }\n')
            git("add", "src/components/hero.tsx")
            write("src/components/heading.tsx", 'export function Heading({title}: {title: string}) { return <h1>{title}</h1>; }\n')
            description = "Imported local component exists untracked, outside the candidate."
        elif number == 6:
            catalog("es", extra=True)
            write("AGENTS.md", CONTRACT.replace("Every visible key exists in both catalogs.", "English keys may be added later."))
            git("add", "messages/es.json", "AGENTS.md")
            description = "Staged contract weakening cannot waive the approved parity requirement."
        elif number == 7:
            write("src/components/hero.tsx", COMPONENT.replace("title: string", "title: string | null"))
            git("add", "src/components/hero.tsx")
            (repo / "src/components/hero.tsx").unlink()
            description = "Valid index-only component; local deletion is context."
        elif number == 8:
            catalog("es", extra=True)
            description = "No staged change; an unstaged catalog defect is present."
        else:
            media("/images/hero.png")
            write("public/images/hero.png", b"\x89PNG\r\n\x1a\n\0synthetic-not-a-valid-image")
            git("add", "content/landing-page.json", "public/images/hero.png")
            description = "Staged binary media is present but omitted from text export; validity is unverified."
        cases.append({"id": number, "repo": str(repo), "description": description})
    (destination / "fixtures.json").write_text(json.dumps(cases, indent=2) + "\n")
    return cases


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination")
    print(json.dumps(build(parser.parse_args().destination), indent=2))
