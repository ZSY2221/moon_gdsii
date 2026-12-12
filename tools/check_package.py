import hashlib
import re
import subprocess
import tempfile
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]

PRIVATE = re.compile(
    r"(?im)\b[a-z]:[\\/]|file://|(?:/Users/|/home/|/mnt/[a-z]/)[^/\s]+/|"
    r"\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|"
    r"BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY|"
    r"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{50,})\b"
)
LINKS = (
    re.compile(r"\[[^\]\n]+\]\(\s*<?([^)\s>]+)>?"),
    re.compile(r"(?m)^\s{0,3}\[[^\]\n]+\]:\s*<?([^\s>]+)>?"),
    re.compile(r"""(?i)<(?:a|img)\s+[^>]*?\b(?:href|src)\s*=\s*["']([^"']+)["']"""),
)
DOCS = {"README.md", "README.zh-CN.md"}


SOURCES = set("""
audit.mbt audit_test.mbt boolean.mbt boolean_test.mbt codec_test.mbt conformance_test.mbt
connectivity.mbt connectivity_test.mbt decode.mbt drc.mbt drc_test.mbt encode.mbt gdsii.mbt
geometry.mbt geometry_test.mbt hier_drc.mbt hier_drc_wbtest.mbt lvs.mbt lvs_test.mbt
pex.mbt pex_test.mbt real8.mbt real8_test.mbt record.mbt region.mbt region_test.mbt
samples.mbt spatial.mbt spatial_wbtest.mbt spice.mbt spice_parse.mbt spice_parse_test.mbt
spice_sample.mbt spice_test.mbt stream_safety_test.mbt types.mbt
""".split())


def check(condition, message):
    if not condition:
        raise SystemExit(message)


def read_utf8(path):
    try:
        return path.read_text(encoding="utf-8")
    except UnicodeDecodeError as error:
        raise SystemExit(f"Invalid UTF-8 in {path.name} at byte {error.start}") from error


def field(manifest, key):
    match = re.search(rf'(?m)^{key}\s*=\s*"([^"]+)"', manifest)
    check(match is not None, f"Missing module metadata: {key}")
    return match[1]


def check_core_notice(text):
    for title, following, digest in (
        ("MoonBit core LICENSE", "MoonBit core NOTICE",
         "86460c45017ffacb9aa9e18850fa9fdb036339dc8851125465f4a3f3442fc894"),
        ("MoonBit core NOTICE", "Go LICENSE",
         "ea653d03f1a8528128a650333f6cfb83f41165ce80e7d5689e7459d528714d52"),
    ):
        header = title + " (verbatim)"
        parts = text.split(header + "\n" + "=" * len(header) + "\n\n")
        check(len(parts) == 2, f"Missing or duplicate {title}")
        body = parts[1].partition("\n" + following + " (verbatim)\n")[0]
        check(hashlib.sha256(body.encode()).hexdigest() == digest, f"Altered {title}")


def check_readme(name, text):
    check("\ufffd" not in text, f"Unicode replacement character in {name}")
    if name == "README.zh-CN.md":
        for anchor in ("流式编解码", "层次化 DRC", "性能基准"):
            check(anchor in text, f"Missing Chinese anchor in {name}: {anchor}")


def main():
    source = read_utf8(ROOT / "moon.mod")
    expected = {key: field(source, key) for key in ("name", "version", "readme", "license", "repository")}
    archive = ROOT / "_build" / "publish" / (expected["name"].replace("/", "-") + "-" + expected["version"] + ".zip")
    with ZipFile(archive) as package, tempfile.TemporaryDirectory(prefix="gdsii-package-") as temp:
        files = package.namelist()
        check(package.testzip() is None and len(files) == len(set(files)), "Invalid ZIP or duplicate members")
        check(all(PurePosixPath(name).name == name and "\\" not in name and name not in (".", "..")
                  for name in files), "Package contains a non-root or unsafe member")
        allowed = {"LICENSE", "README.md", "README.zh-CN.md", "THIRD_PARTY_NOTICES.md", "moon.mod", "moon.pkg", "pkg.generated.mbti"}
        check(allowed.issubset(files), "Package is missing release metadata or README")
        difference = set(files) ^ (allowed | SOURCES)
        check(not difference, f"Unexpected or missing package members: {sorted(difference)}")
        package.extractall(temp)
        unpacked = Path(temp)
        actual = read_utf8(unpacked / "moon.mod")
        for key, value in expected.items():
            check(field(actual, key) == value, f"Packaged module {key} differs")
        check(expected["readme"] in files and expected["license"] == "Apache-2.0", "Invalid metadata files")
        check(not re.search(r"(?m)^\s*import\s*\{", actual), "Core module gains a nonstandard dependency")

        check((unpacked / "THIRD_PARTY_NOTICES.md").read_bytes() == (ROOT / "THIRD_PARTY_NOTICES.md").read_bytes(),
              "Packaged third-party notice differs from the repository notice")

        links = set()
        repository = urlsplit(expected["repository"])
        pinned = f"{repository.path.rstrip('/')}/blob/v{expected['version']}/"
        for name in files:
            text = read_utf8(unpacked / name)
            check(PRIVATE.search(text) is None, f"Local path, contact address or key pattern in {name}")
            if name in DOCS:
                check_readme(name, text)
            if name == "THIRD_PARTY_NOTICES.md":
                check_core_notice(text)
            if not name.endswith(".md"):
                continue
            for link_pattern in LINKS:
                for url in link_pattern.findall(text):
                    parsed = urlsplit(url)
                    if url.startswith("#"):
                        continue
                    check(parsed.scheme == "https" and bool(parsed.netloc),
                          f"Expected an absolute HTTPS link in {name}: {url}")
                    if (name in DOCS and parsed.netloc.lower() == repository.netloc.lower()
                            and (parsed.path.lower().startswith(repository.path.lower() + "/")
                                 or parsed.path.lower() == repository.path.lower())):
                        check(parsed.path.startswith(pinned), f"Project link must point to the release tag in {name}: {url}")
                        subpath = PurePosixPath(unquote(parsed.path[len(pinned):]))
                        check(not subpath.is_absolute() and ".." not in subpath.parts
                              and (ROOT / subpath).is_file(), f"Unknown release document in {name}: {url}")
                    links.add(url)
        print(f"{archive.name}: extracted and checked {len(files)} files, {archive.stat().st_size} ZIP bytes, "
              f"metadata, and {len(links)} absolute links", flush=True)
        for link in sorted(links):
            print(link)
        subprocess.run(["moon", "test", "--deny-warn", "--target", "wasm-gc"],
                       cwd=unpacked, check=True, timeout=180)


if __name__ == "__main__":
    main()
