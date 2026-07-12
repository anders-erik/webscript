

import { exec } from 'child_process';

import fs from 'fs';


export async function run(script)
{
    return await exec(`${script.content}`, (error, stdout, stderr) =>
    {
        let output = "";

        if (stderr)
            output = stderr.trim();
        else
            output = stdout.trim();

        resolve(output);
    });
}

// echo "your_password" | sudo -S -k <command>
export function run_sudo(script, password)
{
    const sudo_content = `echo ${password} | sudo -S -k ${script.content}`;

    return await exec(sudo_content, (error, stdout, stderr) =>
    {
        let output = "";

        if (stderr)
            output = stderr.trim();
        else
            output = stdout.trim();

        resolve(output);
    });
}





