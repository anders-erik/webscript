#!/bin/bash


function create_prod_dir()
{
    sudo mkdir -p /prod/scraep
    sudo chown -R $USER:$USER /prod/scraep
}

function create_prod_db()
{
    sqlite3 /prod/scraep/scraep.db < ./crud/script/schema.sql
}


function script_start_dev()
{
    node --watch ./crud/script/server.js
}