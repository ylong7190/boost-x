"""Boost make.fun posts on X.

The entry is the posts themselves; this program only hands in the list:
POSTS.json ({"posts": ["https://x.com/<handle>/status/<id>", ...]}, at most 4,
all from one X account) is copied to /output/POSTS.json for the house to read.
"""
import os, shutil

os.makedirs("/output", exist_ok=True)
shutil.copyfile("POSTS.json", "/output/POSTS.json")
