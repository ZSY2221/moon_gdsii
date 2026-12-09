import re
import tempfile
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]

PRIVATE = re.compile(
    r"(?im)\b[a-z]:[\\/]|file://|(?:/Users/|/home/)[^/\s]+/|"
    r"\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|"
    r"BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY|"
    r"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{50,})\b"
)
LINK = re.compile(r"\[[^\]\n]+\]\(([^)\s]+)\)")


def check(condition, message):
    if not condition:
        raise SystemExit(message)


def field(manifest, key):
    match = re.search(rf'(?m)^{key}\s*=\s*"([^"]+)"', manifest)
    check(match is not None, f"Missing module metadata: {key}")
    return match[1]


def main():
    source = (ROOT / "moon.mod").read_text(encoding="utf-8")
    expected = {key: field(source, key) for key in ("name", "version", "readme", "license", "repository")}
    archive = ROOT / "_build" / "publish" / (expected["name"].replace("/", "-") + "-" + expected["version"] + ".zip")
    with ZipFile(archive) as package, tempfile.TemporaryDirectory(prefix="gdsii-package-") as temp:
        files = package.namelist()
        check(package.testzip() is None and len(files) == len(set(files)), "Invalid ZIP or duplicate members")
        check(all(PurePosixPath(name).name == name and "\\" not in name and name not in (".", "..")
                  for name in files), "Package contains a non-root or unsafe member")
        allowed = {"LICENSE", "README.md", "README.zh-CN.md", "THIRD_PARTY_NOTICES.md", "moon.mod", "moon.pkg", "pkg.generated.mbti"}
        check(allowed.issubset(files), "Package is missing release metadata or README")
        check(all(name in allowed or name.endswith(".mbt") for name in files), "Unexpected package member")
        package.extractall(temp)
        unpacked = Path(temp)
        actual = (unpacked / "moon.mod").read_text(encoding="utf-8")
        for key, value in expected.items():
            check(field(actual, key) == value, f"Packaged module {key} differs")
        check(expected["readme"] in files and expected["license"] == "Apache-2.0", "Invalid metadata files")
        links = set()
        for name in files:
            text = (unpacked / name).read_text(encoding="utf-8")
            check(PRIVATE.search(text) is None, f"Local path, contact address or key pattern in {name}")
            if name.endswith(".md"):
                for url in LINK.findall(text):
                    parsed = urlsplit(url)
                    if parsed.scheme:
                        check(parsed.scheme == "https" and bool(parsed.netloc), f"Invalid external link in {name}")
                        links.add(url)
                    elif parsed.path:
                        relative = unquote(parsed.path)
                        check(relative in files, f"Broken relative link in {name}: {relative}")
        print(f"{archive.name}: extracted and checked {len(files)} files, metadata, and {len(links)} absolute links")
        for link in sorted(links):
            print(link)


if __name__ == "__main__":
    main()
