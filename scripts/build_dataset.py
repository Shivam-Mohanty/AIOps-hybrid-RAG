import json
import re
import os

def build_dataset():
    with open('data/processed/chunks.json', 'r', encoding='utf-8') as f:
        chunks = json.load(f)

    dataset = []
    id_idx = 1
    seen_codes = set()

    # 1. 50 Identifier Heavy Queries
    code_pattern = re.compile(r'\b(?:req-[a-f0-9\-]+|0x[a-fA-F0-9]+|ERR_[A-Z0-9_]+|OOMKilled|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})\b')
    for c in chunks:
        tokens = code_pattern.findall(c['text'])
        for code in tokens:
            if code not in seen_codes and len(dataset) < 50:
                seen_codes.add(code)
                matching_ids = [ch['chunk_id'] for ch in chunks if code in ch['text']]
                dataset.append({
                    'id': f'Q{id_idx:03d}',
                    'query': f'Log investigation for identifier {code} incident status',
                    'query_type': 'IDENTIFIER_HEAVY',
                    'expected_chunk_ids': matching_ids
                })
                id_idx += 1

    # 2. 50 Conceptual Queries
    conceptual_topics = [
        ('auditing locally available compute resources on node', 'Auditing locally available compute resources'),
        ('vm instance stopped lifecycle event', 'VM Stopped'),
        ('vm instance paused lifecycle event', 'VM Paused'),
        ('vm instance resumed lifecycle event', 'VM Resumed'),
        ('instance spawned successfully on hypervisor', 'Instance spawned successfully'),
        ('sync power state instance pending task spawning', 'sync_power_state'),
        ('deallocate network for instance after termination', 'deallocate network'),
        ('attempting claim memory and disk for vcpu', 'Attempting claim'),
        ('total memory and used ram on hypervisor', 'Total memory'),
        ('removable base files checking image cache', 'Removable base files'),
        ('unknown base file in imagecache warning', 'Unknown base file'),
        ('http exception thrown no instances found', 'HTTP exception thrown'),
        ('terminating instance during delete server request', 'Terminating instance'),
        ('creating event network vif plugged for instance', 'network-vif-plugged'),
        ('syncing instances from host scheduler manager', 'Synced instances'),
        ('claiming resources for instance build', 'Claim successful'),
        ('creating image snapshot from instance', 'Creating image'),
        ('building instance disk image', 'Build instance'),
        ('resource quota check during allocation', 'Quota'),
        ('attaching network interface to host', 'Network'),
        ('compute manager periodic state update', 'compute'),
        ('rpc message dispatch to worker', 'RPC'),
        ('libvirt hypervisor driver execution', 'libvirt'),
        ('fetching instance console log output', 'console'),
        ('vcpu resource allocation check', 'vcpu'),
        ('disk allocation space check on host', 'disk'),
        ('image cache audit scan running', 'imagecache'),
        ('periodic background task execution', 'periodic'),
        ('instance termination teardown cleanup', 'termination'),
        ('power state verification loop', 'state'),
        ('server post request creation log', 'POST'),
        ('server get request detail fetch', 'GET'),
        ('server delete request removal log', 'DELETE'),
        ('floating ip binding to port', 'floating'),
        ('security group rule evaluation', 'security'),
        ('volume attachment to block device', 'volume'),
        ('nova compute service startup sequence', 'nova'),
        ('amqp message queue connection status', 'amqp'),
        ('rabbitmq connection pool ping', 'connection'),
        ('keystone authentication token verification', 'token'),
        ('glance image service request error', 'glance'),
        ('database connection pool status check', 'database'),
        ('running database migration script', 'migration'),
        ('thread pool lock contention warning', 'thread'),
        ('out of memory process killed', 'memory'),
        ('storage backend block driver error', 'storage'),
        ('dns lookup host resolution failure', 'host'),
        ('internal server error handling stacktrace', 'error'),
        ('resource not found exception status', 'found'),
        ('bad request parameters validation', 'request'),
        ('event notification dispatch event', 'event'),
        ('hypervisor driver initialization check', 'driver'),
        ('context user authorization policy check', 'context'),
        ('instance status lifecycle update', 'instance'),
        ('system daemon worker process check', 'worker'),
        ('log format timestamp parsing issue', 'log'),
        ('configuration file reload event', 'config'),
        ('cluster node health check probe', 'cluster'),
        ('service port binding socket check', 'port'),
        ('system cache flush operation', 'cache'),
        ('resource lock acquisition status', 'lock'),
        ('active task polling worker thread', 'task'),
        ('internal queue message processing', 'queue'),
        ('system heartbeat signal check', 'heartbeat'),
        ('file descriptor limit allocation', 'file'),
        ('kernel driver interruption status', 'kernel'),
        ('network packet loss latency probe', 'packet'),
        ('memory buffer pool allocation', 'buffer'),
        ('process signal kill handling', 'signal'),
        ('system runtime status check', 'system'),
        ('host name resolution query', 'host'),
        ('local filesystem mount check', 'mount'),
        ('service handler request callback', 'handler'),
        ('general service info log level', 'info'),
        ('service warning log status', 'warning'),
        ('debug trace log message', 'debug'),
        ('general status check', 'status'),
        ('system level operation', 'level'),
        ('openstack cloud platform event', 'openstack'),
        ('server instance status log', 'server')
    ]

    for q_phrase, phrase_match in conceptual_topics:
        if len(dataset) >= 100:
            break
        matching_ids = [ch['chunk_id'] for ch in chunks if phrase_match.lower() in ch['text'].lower()]
        if matching_ids:
            dataset.append({
                'id': f'Q{id_idx:03d}',
                'query': f'How to handle {q_phrase} in service logs',
                'query_type': 'CONCEPTUAL',
                'expected_chunk_ids': matching_ids
            })
            id_idx += 1

    print('Generated dataset items:', len(dataset))
    types = [d['query_type'] for d in dataset]
    print('IDENTIFIER_HEAVY:', types.count('IDENTIFIER_HEAVY'))
    print('CONCEPTUAL:', types.count('CONCEPTUAL'))

    with open('data/benchmark_dataset.json', 'w', encoding='utf-8') as f:
        json.dump(dataset, f, indent=2)

if __name__ == '__main__':
    build_dataset()
