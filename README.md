```
deno install --allow-scripts

deno run -A index.ts
```

Error
```
[#95500] ops time 41[ms] (rows: 0)
[#95600] ops time 39[ms] (rows: 0)
[#95700] ops time 41[ms] (rows: 0)
[#95800] ops time 40[ms] (rows: 0)
[#95900] ops time 39[ms] (rows: 0)
[#96000] ops time 39[ms] (rows: 0)
[#96100] ops time 40[ms] (rows: 0)
[#96200] ops time 38[ms] (rows: 0)
TopMemoryContext: 272016 total in 7 blocks; 122696 free (622 chunks); 149320 used
  TopTransactionContext: 8192 total in 1 blocks; 7896 free (0 chunks); 296 used
  RI compare cache: 8192 total in 1 blocks; 5336 free (0 chunks); 2856 used
  RI query cache: 8192 total in 1 blocks; 4368 free (0 chunks); 3824 used
  RI constraint cache: 40608 total in 2 blocks; 5336 free (0 chunks); 35272 used
  MV trigger info: 8192 total in 1 blocks; 4368 free (0 chunks); 3824 used
  MV query cache: 8192 total in 1 blocks; 4880 free (0 chunks); 3312 used
  CFuncHash: 8192 total in 1 blocks; 4368 free (0 chunks); 3824 used
  Sequence values: 8192 total in 1 blocks; 4368 free (0 chunks); 3824 used
  Attopt cache: 16384 total in 2 blocks; 2216 free (3 chunks); 14168 used
  Rendezvous variable hash: 8192 total in 1 blocks; 3280 free (0 chunks); 4912 used
  PLpgSQL function hash: 8192 total in 1 blocks; 5336 free (0 chunks); 2856 used
  RegexpCacheMemoryContext: 1024 total in 1 blocks; 888 free (0 chunks); 136 used
    RegexpMemoryContext: 9248 total in 4 blocks; 3080 free (6 chunks); 6168 used: ^\\echo.*$
    RegexpMemoryContext: 7200 total in 3 blocks; 1928 free (4 chunks); 5272 used: ^[^0-9]*
  Tsearch parser cache: 8192 total in 1 blocks; 4304 free (0 chunks); 3888 used
  TableSpace cache: 8192 total in 1 blocks; 5072 free (0 chunks); 3120 used
  Type information cache: 24352 total in 2 blocks; 5336 free (0 chunks); 19016 used
  Record information cache: 8192 total in 1 blocks; 4296 free (0 chunks); 3896 used
  Operator lookup cache: 40960 total in 3 blocks; 21656 free (12 chunks); 19304 used
  search_path processing cache: 8192 total in 1 blocks; 6768 free (4 chunks); 1424 used
  RowDescriptionContext: 8192 total in 1 blocks; 7024 free (0 chunks); 1168 used
  MessageContext: 1971322880 total in 245 blocks; 744 free (2 chunks); 1971322136 used
  Portal hash: 8192 total in 1 blocks; 3344 free (0 chunks); 4848 used
  TopPortalContext: 8192 total in 1 blocks; 8056 free (1 chunks); 136 used
  Relcache by OID: 16384 total in 2 blocks; 6296 free (2 chunks); 10088 used
  Operator class cache: 8192 total in 1 blocks; 4304 free (0 chunks); 3888 used
  PgStat Pending: 81920 total in 13 blocks; 6256 free (33 chunks); 75664 used
  PgStat Shared Ref Hash: 11296 total in 2 blocks; 848 free (0 chunks); 10448 used
  PgStat Shared Ref: 16384 total in 5 blocks; 4752 free (4 chunks); 11632 used
  smgr relation table: 65536 total in 4 blocks; 32848 free (16 chunks); 32688 used
  TransactionAbortContext: 32768 total in 1 blocks; 32632 free (0 chunks); 136 used
  Portal hash: 8192 total in 1 blocks; 3344 free (0 chunks); 4848 used
  TopPortalContext: 8192 total in 1 blocks; 8056 free (0 chunks); 136 used
  Relcache by OID: 16384 total in 2 blocks; 7856 free (2 chunks); 8528 used
  CacheMemoryContext: 4202888 total in 11 blocks; 1222432 free (71 chunks); 2980456 used
    CachedPlan: 4096 total in 3 blocks; 1552 free (0 chunks); 2544 used: SELECT 1 FROM ONLY "public"."test_other" x WHERE $1 OPERATOR(pg_catalog.=) "other_id" FOR KEY SHARE ...
    CachedPlan: 4096 total in 3 blocks; 1336 free (0 chunks); 2760 used: SELECT 1 FROM ONLY "public"."test" x WHERE "id" OPERATOR(pg_catalog.=) $1 FOR KEY SHARE OF x
    CachedPlanSource: 2048 total in 2 blocks; 584 free (0 chunks); 1464 used: SELECT 1 FROM ONLY "public"."test_other" x WHERE $1 OPERATOR(pg_catalog.=) "other_id" FOR KEY SHARE ...
      CachedPlanQuery: 2048 total in 2 blocks; 408 free (0 chunks); 1640 used
    SPI Plan: 1024 total in 1 blocks; 760 free (0 chunks); 264 used
    CachedPlanSource: 2048 total in 2 blocks; 600 free (0 chunks); 1448 used: SELECT 1 FROM ONLY "public"."test" x WHERE "id" OPERATOR(pg_catalog.=) $1 FOR KEY SHARE OF x
      CachedPlanQuery: 2048 total in 2 blocks; 456 free (0 chunks); 1592 used
    SPI Plan: 1024 total in 1 blocks; 760 free (0 chunks); 264 used
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: test_name_counts_index
    index info: 2048 total in 2 blocks; 960 free (0 chunks); 1088 used: pg_toast_16434_index
    index info: 1024 total in 1 blocks; 304 free (0 chunks); 720 used: test_other_pkey
    index info: 1024 total in 1 blocks; 232 free (0 chunks); 792 used: test_pkey
    index info: 2048 total in 2 blocks; 960 free (0 chunks); 1088 used: pg_toast_16401_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_ivm_immv_pkey
    index info: 2048 total in 2 blocks; 960 free (0 chunks); 1088 used: pg_toast_16386_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_6106_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3350_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_6243_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3456_index
    index info: 1024 total in 1 blocks; 8 free (0 chunks); 1016 used: pg_collation_name_enc_nsp_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_collation_oid_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3592_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3596_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3394_index
    index info: 2048 total in 2 blocks; 816 free (0 chunks); 1232 used: pg_init_privs_o_c_o_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_826_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_6000_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3256_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_1417_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_2328_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3079_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_extension_name_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_extension_oid_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_ts_template_oid_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_ts_template_tmplname_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3600_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_ts_dict_oid_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_ts_dict_dictname_index
    index info: 1024 total in 1 blocks; 8 free (0 chunks); 1016 used: pg_ts_config_map_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_ts_config_oid_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_ts_config_cfgname_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_2396_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_auth_members_oid_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_auth_members_grantor_index
    index info: 2048 total in 2 blocks; 976 free (0 chunks); 1072 used: pg_auth_members_role_member_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_1213_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_2964_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_1262_index
    index info: 2048 total in 2 blocks; 816 free (0 chunks); 1232 used: pg_depend_reference_index
    index info: 2048 total in 2 blocks; 816 free (0 chunks); 1232 used: pg_depend_depender_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_2615_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_namespace_nspname_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_2609_index
    index info: 2048 total in 2 blocks; 816 free (0 chunks); 1232 used: pg_description_o_c_o_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3466_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_2620_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_rewrite_oid_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3381_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_2600_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_2612_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_language_oid_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_language_name_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_2606_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_constraint_oid_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_constraint_contypid_index
    index info: 2048 total in 2 blocks; 784 free (0 chunks); 1264 used: pg_constraint_conrelid_contypid_conname_index
    index info: 2048 total in 2 blocks; 888 free (0 chunks); 1160 used: pg_constraint_conname_nsp_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_constraint_conparentid_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_2604_index
    index info: 2048 total in 2 blocks; 856 free (0 chunks); 1192 used: pg_class_tblspc_relfilenode_index
    index info: 2048 total in 2 blocks; 888 free (0 chunks); 1160 used: pg_class_relname_nsp_index
    index info: 2048 total in 2 blocks; 816 free (0 chunks); 1232 used: pg_proc_proname_args_nsp_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_proc_oid_index
    index info: 2048 total in 2 blocks; 888 free (0 chunks); 1160 used: pg_attribute_relid_attnam_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_6100_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_1418_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3429_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_1260_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_3118_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_toast_1247_index
    index info: 2048 total in 2 blocks; 888 free (0 chunks); 1160 used: pg_type_typname_nsp_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_type_oid_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_namespace_oid_index
    index info: 1024 total in 1 blocks; 8 free (0 chunks); 1016 used: pg_subscription_rel_srrelid_srsubid_index
    index info: 1024 total in 1 blocks; 296 free (0 chunks); 728 used: pg_publication_rel_prpubid_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_publication_rel_oid_index
    index info: 1024 total in 1 blocks; 296 free (0 chunks); 728 used: pg_publication_namespace_oid_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_publication_oid_index
    index info: 1024 total in 1 blocks; 216 free (0 chunks); 808 used: pg_sequence_seqrelid_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_transform_oid_index
    index info: 1024 total in 1 blocks; 296 free (0 chunks); 728 used: pg_partitioned_table_partrelid_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_parameter_acl_oid_index
    index info: 3072 total in 2 blocks; 1376 free (1 chunks); 1696 used: pg_seclabel_object_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_default_acl_oid_index
    index info: 1024 total in 1 blocks; 296 free (0 chunks); 728 used: pg_replication_origin_roiident_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_policy_oid_index
    index info: 2048 total in 2 blocks; 888 free (0 chunks); 1160 used: pg_shdescription_o_c_index
    index info: 1024 total in 1 blocks; 40 free (0 chunks); 984 used: pg_shdepend_reference_index
    index info: 1024 total in 1 blocks; 8 free (0 chunks); 1016 used: pg_db_role_setting_databaseid_rol_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_conversion_oid_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_enum_oid_index
    index info: 1024 total in 1 blocks; 328 free (0 chunks); 696 used: pg_cast_oid_index
    331 more child contexts containing 2498560 total in 867 blocks; 446248 free (52 chunks); 2052312 used
  WAL record construction: 272544 total in 2 blocks; 6760 free (0 chunks); 265784 used
  PrivateRefCount: 8192 total in 1 blocks; 4880 free (0 chunks); 3312 used
  MdSmgr: 8192 total in 1 blocks; 2168 free (0 chunks); 6024 used
  Pending ops context: 8192 total in 1 blocks; 7896 free (0 chunks); 296 used
    Pending Ops Table: 32768 total in 3 blocks; 16496 free (8 chunks); 16272 used
  LOCALLOCK hash: 32768 total in 3 blocks; 5248 free (7 chunks); 27520 used
  GUCMemoryContext: 24576 total in 2 blocks; 13400 free (10 chunks); 11176 used
    GUC hash table: 16384 total in 2 blocks; 5776 free (2 chunks); 10608 used
  Timezones: 104064 total in 2 blocks; 5400 free (0 chunks); 98664 used
  ErrorContext: 8192 total in 1 blocks; 8056 free (6 chunks); 136 used
Grand total: 1979481432 bytes in 1340 blocks; 2132472 free (868 chunks); 1977348960 used
/home/runner/work/pglite/pglite/src/backend/storage/file/fd.c# 239:/home/runner/work/pglite/pglite/pglite-REL_17_5_WASM/./interactive_one.c
2025-08-11 14:54:34.641 GMT [0] ERROR:  out of memory
2025-08-11 14:54:34.641 GMT [0] DETAIL:  Failed on request of size 44 in memory context "MessageContext".
2025-08-11 14:54:34.641 GMT [0] STATEMENT:  DELETE FROM test WHERE id = 96286
# 243:/home/runner/work/pglite/pglite/pglite-REL_17_5_WASM/./interactive_one.c
error: Uncaught (in promise) error: out of memory
    at file:///Users/username/pglite-crash/node_modules/.deno/pg-pool@3.10.1/node_modules/pg-pool/index.js:45:11
    at eventLoopTick (ext:core/01_core.js:178:7)
    at async file:///Users/username/pglite-crash/index.ts:16:5
```