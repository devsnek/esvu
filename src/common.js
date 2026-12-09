'use strict';

const os = require('os');
const path = require('path');
const fs = require('fs');
const decompress = require('decompress');
const tar = require('tar');
const rimraf = require('rimraf');
const fetch = require('node-fetch');

const ESVU_PATH = (() => {
  const NEW_ESVU_PATH = process.env.ESVU_PATH
    || path.join(process.env.XDG_DATA_HOME || os.homedir(), '.esvu');
  const OLD_ESVU_PATH = path.join(os.homedir(), '.esvu');

  try {
    fs.statSync(path.join(OLD_ESVU_PATH, 'status.json'));
    return OLD_ESVU_PATH;
  } catch {
    return NEW_ESVU_PATH;
  }
})();

const STATUS_PATH = path.join(ESVU_PATH, 'status.json');

async function fileExists(file) {
  try {
    await fs.promises.stat(file);
    return true;
  } catch {
    return false;
  }
}

async function ensureDirectory(dir) {
  if (!(await fileExists(dir))) {
    await fs.promises.mkdir(dir, { recursive: true });
  }
}

async function symlink(target, dest) {
  try {
    await fs.promises.unlink(dest);
  } catch {
    // x
  }
  await fs.promises.symlink(target, dest);
}

function rmdir(dir) {
  return new Promise((resolve, reject) => {
    rimraf(dir, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
}

function guessPlatform() {
  return `${os.platform()}-${os.arch()}`;
}

async function unzip(from, to) {
  await rmdir(to);
  await decompress(from, to);
}

async function untar(from, to) {
  await rmdir(to);
  await ensureDirectory(to);
  await tar.extract({ file: from, cwd: to });
}

async function fetchGitHubAPI(url) {
  const headers = {};
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const r = await fetch(url, { headers });
  if (!r.ok) {
    let message = r.statusText;
    try {
      ({ message } = await r.json());
    } catch {
      // ignored
    }
    throw new Error(
      `GitHub API request to ${url} failed: ${r.status} ${message}`,
    );
  }
  return r.json();
}

module.exports = {
  ESVU_PATH,
  STATUS_PATH,
  fileExists,
  ensureDirectory,
  symlink,
  rmdir,
  platform: guessPlatform(),
  unzip,
  untar,
  fetchGitHubAPI,
};
