---
title: "Bandit Level 0"
date: 2026-12-21 00:00:00 +0800
tags: [bandit, overthewire]
summary: Introduction to OverTheWire Bandit level 0 connecting with SSH.
---

## Key Things to Know

- Command: `SSH`
- Server: `bandit.labs.overthewire.org`
- Port: `2220`
- Username: `bandit0`
- password: `bandit0`

## Goal

To connect to the game via SSH.

## Solution

**1. Connect to the server**

First, we SSH into the machine. The basic command structure usually looks like this: 
```
ssh <username>@<server> -p <port>

```
Using the info we were provided we get:
```bash
ssh bandit0@bandit.labs.overthewire.org -p 2220
```
Terminal output:
```
bandit0@bandit.labs.overthewire.org's password:
```

**2. Enter the password**

When you run the comamnd, you'll be prompted for the password. Type this and press Enter:

```bash
bandit0
```
Nothing shows while type this is normal under linux. And your in done as you should be logged into the remote device. You can now move onto the next level.

## Next Level

One you have the password for bandit1, connect with:

```bash
ssh bandit1@bandit.labs.overthewire.org -p 2220
```

---
Game by [OverTheWire](https://overthewire.org/wargames/bandit/).
 
