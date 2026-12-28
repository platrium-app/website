#!/bin/bash
# store/accounts.sh <simulator id> on|off
# Shows example accounts and servers in the app's account list, for one picture. Simulators only.
set -e
db="$(find ~/Library/Developer/CoreSimulator/Devices/"$1"/data/Containers/Shared/AppGroup -name platrium.sqlite)"
xcrun simctl terminate "$1" org.platrium.Platrium || true
sleep 1
if [ "$2" = on ]; then
  sqlite3 -bail "$db" "begin;
    -- The app would mark accounts it can't reach with 'Sign in again'.
    create trigger demo before update of status on account begin select raise(ignore); end;
    create table demo_url as select id, url from server;
    update server set url = 'https://drive.alder.example' where id = (select server_id from account limit 1);
    insert into server values ('S2', 'hale', 'https://nas.hale.example', '2030-01-01'), ('S3', 'club', 'https://files.lakerowing.example', '2030-01-02');
    insert into account
      select n.id, coalesce(n.server, a.server_id), a.remote_tenant_id, n.id, n.email, a.token_id, a.device_id, 'active', n.at, n.at, n.organization, a.display_name
      from (select * from account limit 1) a, (
        select 'A1' id, null server, 'studio@alder.example' email, 'Alder Studio' organization, '2030-01-01' at
        union all select 'A2', 'S2', 'nora@hale.example', 'Home', '2030-01-01'
        union all select 'A3', 'S3', 'nora@lakerowing.example', 'Lake Rowing Club', '2030-01-02') n; commit;"
else
  sqlite3 -bail "$db" "begin;
    drop trigger demo;
    delete from account where id in ('A1', 'A2', 'A3');
    delete from server where id in ('S2', 'S3');
    update server set url = (select url from demo_url where demo_url.id = server.id);
    drop table demo_url; commit;"
fi
xcrun simctl launch "$1" org.platrium.Platrium
