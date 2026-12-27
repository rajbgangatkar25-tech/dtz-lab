'use strict';
/* Scoped offline cache; all URLs are relative to the service-worker scope.
 * Shell assets use network-first revalidation. The full audio pack is
 * explicitly downloaded from the settings panel, not during install. */
const DTZ_SHELL_VERSION='2026-12-27.1';
const DTZ_AUDIO_VERSION='34a1668e43ea0290';
const DTZ_SCOPE=self.registration.scope;
const DTZ_PREFIX='dtz-lab:'+DTZ_SCOPE+':';
const DTZ_SHELL_CACHE=DTZ_PREFIX+'shell-'+DTZ_SHELL_VERSION;
const DTZ_AUDIO_CACHE=DTZ_PREFIX+'audio-'+DTZ_AUDIO_VERSION;
const DTZ_SHELL_PATHS=["./","index.html","manifest.webmanifest","dtz-icon.svg","dtz-icon-180.png","dtz-icon-192.png","dtz-icon-512.png","style.css","studio.css","botanical.css","botanical.svg","study-modes.css","exam-mode.css","productive.css","weak-spots.css","backup.css","data.js","book-vocab.js","lessons.js","listen-extra.js","read-extra.js","bookpath.js","drills-foundation.js","drills-early.js","drills-late.js","weak-spots.js","exam-mode.js","productive.js","backup.js","app.js","mock-read-a.js","mock-read-b.js","mock-listen-a.js","mock-listen-b.js","mock-sets.js","mock-sets.css","grammar-tools.js","grammar-supplements.js","support-tr-data.js","support-language.js"];
const DTZ_AUDIO_PATHS=["audio/b0.mp3","audio/b1.mp3","audio/b10.mp3","audio/b100.mp3","audio/b101.mp3","audio/b103.mp3","audio/b104.mp3","audio/b105.mp3","audio/b106.mp3","audio/b107.mp3","audio/b108.mp3","audio/b109.mp3","audio/b11.mp3","audio/b110.mp3","audio/b111.mp3","audio/b112.mp3","audio/b113.mp3","audio/b114.mp3","audio/b115.mp3","audio/b116.mp3","audio/b117.mp3","audio/b118.mp3","audio/b119.mp3","audio/b12.mp3","audio/b120.mp3","audio/b121.mp3","audio/b122.mp3","audio/b123.mp3","audio/b124.mp3","audio/b125.mp3","audio/b126.mp3","audio/b127.mp3","audio/b128.mp3","audio/b129.mp3","audio/b13.mp3","audio/b130.mp3","audio/b131.mp3","audio/b132.mp3","audio/b133.mp3","audio/b134.mp3","audio/b135.mp3","audio/b136.mp3","audio/b137.mp3","audio/b138.mp3","audio/b139.mp3","audio/b14.mp3","audio/b140.mp3","audio/b141.mp3","audio/b142.mp3","audio/b143.mp3","audio/b144.mp3","audio/b145.mp3","audio/b146.mp3","audio/b147.mp3","audio/b148.mp3","audio/b149.mp3","audio/b15.mp3","audio/b150.mp3","audio/b151.mp3","audio/b152.mp3","audio/b153.mp3","audio/b154.mp3","audio/b155.mp3","audio/b156.mp3","audio/b157.mp3","audio/b158.mp3","audio/b159.mp3","audio/b16.mp3","audio/b160.mp3","audio/b161.mp3","audio/b162.mp3","audio/b163.mp3","audio/b164.mp3","audio/b165.mp3","audio/b166.mp3","audio/b167.mp3","audio/b169.mp3","audio/b17.mp3","audio/b170.mp3","audio/b171.mp3","audio/b172.mp3","audio/b173.mp3","audio/b174.mp3","audio/b175.mp3","audio/b176.mp3","audio/b177.mp3","audio/b178.mp3","audio/b179.mp3","audio/b18.mp3","audio/b180.mp3","audio/b181.mp3","audio/b182.mp3","audio/b183.mp3","audio/b184.mp3","audio/b185.mp3","audio/b186.mp3","audio/b187.mp3","audio/b188.mp3","audio/b189.mp3","audio/b19.mp3","audio/b190.mp3","audio/b191.mp3","audio/b192.mp3","audio/b193.mp3","audio/b194.mp3","audio/b195.mp3","audio/b196.mp3","audio/b197.mp3","audio/b198.mp3","audio/b199.mp3","audio/b2.mp3","audio/b20.mp3","audio/b200.mp3","audio/b201.mp3","audio/b202.mp3","audio/b203.mp3","audio/b204.mp3","audio/b205.mp3","audio/b206.mp3","audio/b207.mp3","audio/b208.mp3","audio/b209.mp3","audio/b21.mp3","audio/b210.mp3","audio/b211.mp3","audio/b212.mp3","audio/b213.mp3","audio/b214.mp3","audio/b215.mp3","audio/b216.mp3","audio/b217.mp3","audio/b218.mp3","audio/b219.mp3","audio/b22.mp3","audio/b220.mp3","audio/b221.mp3","audio/b222.mp3","audio/b223.mp3","audio/b224.mp3","audio/b225.mp3","audio/b226.mp3","audio/b227.mp3","audio/b228.mp3","audio/b229.mp3","audio/b23.mp3","audio/b230.mp3","audio/b231.mp3","audio/b232.mp3","audio/b233.mp3","audio/b234.mp3","audio/b235.mp3","audio/b236.mp3","audio/b237.mp3","audio/b238.mp3","audio/b239.mp3","audio/b24.mp3","audio/b240.mp3","audio/b241.mp3","audio/b242.mp3","audio/b243.mp3","audio/b244.mp3","audio/b245.mp3","audio/b246.mp3","audio/b247.mp3","audio/b248.mp3","audio/b249.mp3","audio/b25.mp3","audio/b250.mp3","audio/b251.mp3","audio/b252.mp3","audio/b253.mp3","audio/b254.mp3","audio/b255.mp3","audio/b256.mp3","audio/b257.mp3","audio/b258.mp3","audio/b259.mp3","audio/b26.mp3","audio/b260.mp3","audio/b261.mp3","audio/b262.mp3","audio/b263.mp3","audio/b264.mp3","audio/b265.mp3","audio/b266.mp3","audio/b267.mp3","audio/b268.mp3","audio/b269.mp3","audio/b27.mp3","audio/b270.mp3","audio/b271.mp3","audio/b272.mp3","audio/b273.mp3","audio/b274.mp3","audio/b275.mp3","audio/b276.mp3","audio/b277.mp3","audio/b278.mp3","audio/b279.mp3","audio/b28.mp3","audio/b280.mp3","audio/b281.mp3","audio/b282.mp3","audio/b283.mp3","audio/b284.mp3","audio/b285.mp3","audio/b286.mp3","audio/b287.mp3","audio/b288.mp3","audio/b289.mp3","audio/b29.mp3","audio/b290.mp3","audio/b291.mp3","audio/b296.mp3","audio/b298.mp3","audio/b299.mp3","audio/b3.mp3","audio/b30.mp3","audio/b300.mp3","audio/b301.mp3","audio/b302.mp3","audio/b303.mp3","audio/b304.mp3","audio/b305.mp3","audio/b306.mp3","audio/b307.mp3","audio/b308.mp3","audio/b309.mp3","audio/b31.mp3","audio/b310.mp3","audio/b311.mp3","audio/b312.mp3","audio/b314.mp3","audio/b315.mp3","audio/b316.mp3","audio/b317.mp3","audio/b318.mp3","audio/b319.mp3","audio/b32.mp3","audio/b320.mp3","audio/b321.mp3","audio/b322.mp3","audio/b324.mp3","audio/b325.mp3","audio/b326.mp3","audio/b327.mp3","audio/b328.mp3","audio/b329.mp3","audio/b33.mp3","audio/b330.mp3","audio/b331.mp3","audio/b332.mp3","audio/b333.mp3","audio/b334.mp3","audio/b335.mp3","audio/b336.mp3","audio/b337.mp3","audio/b338.mp3","audio/b339.mp3","audio/b34.mp3","audio/b340.mp3","audio/b341.mp3","audio/b342.mp3","audio/b343.mp3","audio/b344.mp3","audio/b345.mp3","audio/b346.mp3","audio/b347.mp3","audio/b348.mp3","audio/b349.mp3","audio/b35.mp3","audio/b350.mp3","audio/b351.mp3","audio/b352.mp3","audio/b353.mp3","audio/b354.mp3","audio/b355.mp3","audio/b356.mp3","audio/b357.mp3","audio/b358.mp3","audio/b359.mp3","audio/b36.mp3","audio/b360.mp3","audio/b361.mp3","audio/b362.mp3","audio/b363.mp3","audio/b364.mp3","audio/b365.mp3","audio/b366.mp3","audio/b367.mp3","audio/b368.mp3","audio/b369.mp3","audio/b370.mp3","audio/b371.mp3","audio/b372.mp3","audio/b373.mp3","audio/b374.mp3","audio/b375.mp3","audio/b376.mp3","audio/b377.mp3","audio/b378.mp3","audio/b379.mp3","audio/b38.mp3","audio/b380.mp3","audio/b381.mp3","audio/b382.mp3","audio/b383.mp3","audio/b384.mp3","audio/b385.mp3","audio/b386.mp3","audio/b387.mp3","audio/b388.mp3","audio/b389.mp3","audio/b39.mp3","audio/b390.mp3","audio/b391.mp3","audio/b392.mp3","audio/b393.mp3","audio/b394.mp3","audio/b395.mp3","audio/b396.mp3","audio/b397.mp3","audio/b398.mp3","audio/b399.mp3","audio/b4.mp3","audio/b40.mp3","audio/b400.mp3","audio/b401.mp3","audio/b402.mp3","audio/b403.mp3","audio/b404.mp3","audio/b405.mp3","audio/b406.mp3","audio/b407.mp3","audio/b408.mp3","audio/b409.mp3","audio/b41.mp3","audio/b410.mp3","audio/b411.mp3","audio/b412.mp3","audio/b413.mp3","audio/b414.mp3","audio/b415.mp3","audio/b416.mp3","audio/b417.mp3","audio/b418.mp3","audio/b419.mp3","audio/b42.mp3","audio/b420.mp3","audio/b421.mp3","audio/b422.mp3","audio/b423.mp3","audio/b424.mp3","audio/b425.mp3","audio/b426.mp3","audio/b427.mp3","audio/b428.mp3","audio/b429.mp3","audio/b430.mp3","audio/b431.mp3","audio/b432.mp3","audio/b433.mp3","audio/b434.mp3","audio/b435.mp3","audio/b437.mp3","audio/b438.mp3","audio/b439.mp3","audio/b44.mp3","audio/b440.mp3","audio/b441.mp3","audio/b442.mp3","audio/b443.mp3","audio/b444.mp3","audio/b447.mp3","audio/b448.mp3","audio/b449.mp3","audio/b45.mp3","audio/b450.mp3","audio/b451.mp3","audio/b452.mp3","audio/b453.mp3","audio/b454.mp3","audio/b455.mp3","audio/b456.mp3","audio/b457.mp3","audio/b458.mp3","audio/b459.mp3","audio/b46.mp3","audio/b460.mp3","audio/b461.mp3","audio/b462.mp3","audio/b463.mp3","audio/b464.mp3","audio/b465.mp3","audio/b466.mp3","audio/b467.mp3","audio/b468.mp3","audio/b469.mp3","audio/b47.mp3","audio/b470.mp3","audio/b471.mp3","audio/b472.mp3","audio/b473.mp3","audio/b474.mp3","audio/b475.mp3","audio/b476.mp3","audio/b477.mp3","audio/b478.mp3","audio/b479.mp3","audio/b48.mp3","audio/b480.mp3","audio/b481.mp3","audio/b482.mp3","audio/b483.mp3","audio/b484.mp3","audio/b485.mp3","audio/b486.mp3","audio/b487.mp3","audio/b488.mp3","audio/b489.mp3","audio/b49.mp3","audio/b490.mp3","audio/b491.mp3","audio/b492.mp3","audio/b493.mp3","audio/b494.mp3","audio/b495.mp3","audio/b496.mp3","audio/b497.mp3","audio/b498.mp3","audio/b499.mp3","audio/b5.mp3","audio/b50.mp3","audio/b500.mp3","audio/b501.mp3","audio/b502.mp3","audio/b503.mp3","audio/b504.mp3","audio/b505.mp3","audio/b506.mp3","audio/b507.mp3","audio/b508.mp3","audio/b509.mp3","audio/b51.mp3","audio/b510.mp3","audio/b511.mp3","audio/b513.mp3","audio/b514.mp3","audio/b515.mp3","audio/b516.mp3","audio/b517.mp3","audio/b518.mp3","audio/b519.mp3","audio/b52.mp3","audio/b520.mp3","audio/b521.mp3","audio/b522.mp3","audio/b523.mp3","audio/b524.mp3","audio/b525.mp3","audio/b526.mp3","audio/b527.mp3","audio/b528.mp3","audio/b529.mp3","audio/b53.mp3","audio/b530.mp3","audio/b531.mp3","audio/b532.mp3","audio/b533.mp3","audio/b534.mp3","audio/b535.mp3","audio/b536.mp3","audio/b537.mp3","audio/b538.mp3","audio/b539.mp3","audio/b54.mp3","audio/b540.mp3","audio/b541.mp3","audio/b542.mp3","audio/b543.mp3","audio/b544.mp3","audio/b545.mp3","audio/b546.mp3","audio/b547.mp3","audio/b548.mp3","audio/b549.mp3","audio/b55.mp3","audio/b550.mp3","audio/b551.mp3","audio/b552.mp3","audio/b553.mp3","audio/b554.mp3","audio/b555.mp3","audio/b556.mp3","audio/b557.mp3","audio/b558.mp3","audio/b559.mp3","audio/b560.mp3","audio/b561.mp3","audio/b562.mp3","audio/b563.mp3","audio/b564.mp3","audio/b565.mp3","audio/b566.mp3","audio/b567.mp3","audio/b568.mp3","audio/b569.mp3","audio/b57.mp3","audio/b570.mp3","audio/b571.mp3","audio/b572.mp3","audio/b573.mp3","audio/b574.mp3","audio/b575.mp3","audio/b576.mp3","audio/b577.mp3","audio/b578.mp3","audio/b579.mp3","audio/b58.mp3","audio/b580.mp3","audio/b581.mp3","audio/b582.mp3","audio/b583.mp3","audio/b584.mp3","audio/b585.mp3","audio/b586.mp3","audio/b587.mp3","audio/b588.mp3","audio/b589.mp3","audio/b59.mp3","audio/b590.mp3","audio/b591.mp3","audio/b592.mp3","audio/b593.mp3","audio/b594.mp3","audio/b595.mp3","audio/b596.mp3","audio/b597.mp3","audio/b598.mp3","audio/b599.mp3","audio/b6.mp3","audio/b60.mp3","audio/b600.mp3","audio/b601.mp3","audio/b602.mp3","audio/b603.mp3","audio/b604.mp3","audio/b605.mp3","audio/b606.mp3","audio/b607.mp3","audio/b608.mp3","audio/b609.mp3","audio/b61.mp3","audio/b610.mp3","audio/b611.mp3","audio/b612.mp3","audio/b613.mp3","audio/b614.mp3","audio/b615.mp3","audio/b616.mp3","audio/b617.mp3","audio/b618.mp3","audio/b619.mp3","audio/b62.mp3","audio/b620.mp3","audio/b621.mp3","audio/b622.mp3","audio/b623.mp3","audio/b624.mp3","audio/b625.mp3","audio/b626.mp3","audio/b627.mp3","audio/b628.mp3","audio/b629.mp3","audio/b63.mp3","audio/b630.mp3","audio/b631.mp3","audio/b632.mp3","audio/b633.mp3","audio/b634.mp3","audio/b635.mp3","audio/b636.mp3","audio/b637.mp3","audio/b638.mp3","audio/b639.mp3","audio/b64.mp3","audio/b640.mp3","audio/b641.mp3","audio/b642.mp3","audio/b643.mp3","audio/b644.mp3","audio/b645.mp3","audio/b646.mp3","audio/b647.mp3","audio/b648.mp3","audio/b649.mp3","audio/b65.mp3","audio/b650.mp3","audio/b651.mp3","audio/b652.mp3","audio/b653.mp3","audio/b66.mp3","audio/b67.mp3","audio/b68.mp3","audio/b69.mp3","audio/b7.mp3","audio/b70.mp3","audio/b71.mp3","audio/b72.mp3","audio/b73.mp3","audio/b74.mp3","audio/b75.mp3","audio/b76.mp3","audio/b77.mp3","audio/b78.mp3","audio/b79.mp3","audio/b8.mp3","audio/b80.mp3","audio/b81.mp3","audio/b82.mp3","audio/b83.mp3","audio/b84.mp3","audio/b85.mp3","audio/b86.mp3","audio/b87.mp3","audio/b88.mp3","audio/b89.mp3","audio/b9.mp3","audio/b90.mp3","audio/b91.mp3","audio/b92.mp3","audio/b95.mp3","audio/b96.mp3","audio/b98.mp3","audio/b99.mp3","audio/l0.mp3","audio/l1.mp3","audio/l10.mp3","audio/l11.mp3","audio/l12.mp3","audio/l13.mp3","audio/l14.mp3","audio/l15.mp3","audio/l16.mp3","audio/l17.mp3","audio/l18.mp3","audio/l19.mp3","audio/l2.mp3","audio/l20.mp3","audio/l21.mp3","audio/l22.mp3","audio/l23.mp3","audio/l24.mp3","audio/l25.mp3","audio/l26.mp3","audio/l27.mp3","audio/l28.mp3","audio/l29.mp3","audio/l3.mp3","audio/l4.mp3","audio/l5.mp3","audio/l6.mp3","audio/l7.mp3","audio/l8.mp3","audio/l9.mp3","audio/mh1-01.mp3","audio/mh1-02.mp3","audio/mh1-03.mp3","audio/mh1-04.mp3","audio/mh1-05.mp3","audio/mh1-06.mp3","audio/mh1-07.mp3","audio/mh1-08.mp3","audio/mh1-09.mp3","audio/mh1-10.mp3","audio/mh1-12.mp3","audio/mh1-14.mp3","audio/mh1-16.mp3","audio/mh1-18.mp3","audio/mh1-19.mp3","audio/mh1-20.mp3","audio/mh2-01.mp3","audio/mh2-02.mp3","audio/mh2-03.mp3","audio/mh2-04.mp3","audio/mh2-05.mp3","audio/mh2-06.mp3","audio/mh2-07.mp3","audio/mh2-08.mp3","audio/mh2-09.mp3","audio/mh2-10.mp3","audio/mh2-12.mp3","audio/mh2-14.mp3","audio/mh2-16.mp3","audio/mh2-18.mp3","audio/mh2-19.mp3","audio/mh2-20.mp3","audio/mh3-01.mp3","audio/mh3-02.mp3","audio/mh3-03.mp3","audio/mh3-04.mp3","audio/mh3-05.mp3","audio/mh3-06.mp3","audio/mh3-07.mp3","audio/mh3-08.mp3","audio/mh3-09.mp3","audio/mh3-10.mp3","audio/mh3-12.mp3","audio/mh3-14.mp3","audio/mh3-16.mp3","audio/mh3-18.mp3","audio/mh3-19.mp3","audio/mh3-20.mp3","audio/mh4-01.mp3","audio/mh4-02.mp3","audio/mh4-03.mp3","audio/mh4-04.mp3","audio/mh4-05.mp3","audio/mh4-06.mp3","audio/mh4-07.mp3","audio/mh4-08.mp3","audio/mh4-09.mp3","audio/mh4-10.mp3","audio/mh4-12.mp3","audio/mh4-14.mp3","audio/mh4-16.mp3","audio/mh4-18.mp3","audio/mh4-19.mp3","audio/mh4-20.mp3","audio/mh5-01.mp3","audio/mh5-02.mp3","audio/mh5-03.mp3","audio/mh5-04.mp3","audio/mh5-05.mp3","audio/mh5-06.mp3","audio/mh5-07.mp3","audio/mh5-08.mp3","audio/mh5-09.mp3","audio/mh5-10.mp3","audio/mh5-12.mp3","audio/mh5-14.mp3","audio/mh5-16.mp3","audio/mh5-18.mp3","audio/mh5-19.mp3","audio/mh5-20.mp3","audio/mh6-01.mp3","audio/mh6-02.mp3","audio/mh6-03.mp3","audio/mh6-04.mp3","audio/mh6-05.mp3","audio/mh6-06.mp3","audio/mh6-07.mp3","audio/mh6-08.mp3","audio/mh6-09.mp3","audio/mh6-10.mp3","audio/mh6-12.mp3","audio/mh6-14.mp3","audio/mh6-16.mp3","audio/mh6-18.mp3","audio/mh6-19.mp3","audio/mh6-20.mp3","audio/mh7-01.mp3","audio/mh7-02.mp3","audio/mh7-03.mp3","audio/mh7-04.mp3","audio/mh7-05.mp3","audio/mh7-06.mp3","audio/mh7-07.mp3","audio/mh7-08.mp3","audio/mh7-09.mp3","audio/mh7-10.mp3","audio/mh7-12.mp3","audio/mh7-14.mp3","audio/mh7-16.mp3","audio/mh7-18.mp3","audio/mh7-19.mp3","audio/mh7-20.mp3","audio/mh8-01.mp3","audio/mh8-02.mp3","audio/mh8-03.mp3","audio/mh8-04.mp3","audio/mh8-05.mp3","audio/mh8-06.mp3","audio/mh8-07.mp3","audio/mh8-08.mp3","audio/mh8-09.mp3","audio/mh8-10.mp3","audio/mh8-12.mp3","audio/mh8-14.mp3","audio/mh8-16.mp3","audio/mh8-18.mp3","audio/mh8-19.mp3","audio/mh8-20.mp3","audio/v0.mp3","audio/v1.mp3","audio/v10.mp3","audio/v100.mp3","audio/v101.mp3","audio/v102.mp3","audio/v103.mp3","audio/v104.mp3","audio/v105.mp3","audio/v106.mp3","audio/v107.mp3","audio/v108.mp3","audio/v109.mp3","audio/v11.mp3","audio/v110.mp3","audio/v111.mp3","audio/v112.mp3","audio/v113.mp3","audio/v114.mp3","audio/v115.mp3","audio/v116.mp3","audio/v117.mp3","audio/v118.mp3","audio/v119.mp3","audio/v12.mp3","audio/v120.mp3","audio/v121.mp3","audio/v122.mp3","audio/v123.mp3","audio/v124.mp3","audio/v125.mp3","audio/v126.mp3","audio/v127.mp3","audio/v128.mp3","audio/v129.mp3","audio/v13.mp3","audio/v130.mp3","audio/v131.mp3","audio/v132.mp3","audio/v133.mp3","audio/v134.mp3","audio/v135.mp3","audio/v136.mp3","audio/v137.mp3","audio/v138.mp3","audio/v139.mp3","audio/v14.mp3","audio/v140.mp3","audio/v141.mp3","audio/v142.mp3","audio/v143.mp3","audio/v144.mp3","audio/v145.mp3","audio/v146.mp3","audio/v147.mp3","audio/v148.mp3","audio/v149.mp3","audio/v15.mp3","audio/v150.mp3","audio/v151.mp3","audio/v152.mp3","audio/v153.mp3","audio/v154.mp3","audio/v155.mp3","audio/v156.mp3","audio/v157.mp3","audio/v158.mp3","audio/v159.mp3","audio/v16.mp3","audio/v160.mp3","audio/v161.mp3","audio/v162.mp3","audio/v163.mp3","audio/v164.mp3","audio/v165.mp3","audio/v166.mp3","audio/v167.mp3","audio/v168.mp3","audio/v169.mp3","audio/v17.mp3","audio/v170.mp3","audio/v171.mp3","audio/v172.mp3","audio/v173.mp3","audio/v174.mp3","audio/v175.mp3","audio/v176.mp3","audio/v177.mp3","audio/v178.mp3","audio/v179.mp3","audio/v18.mp3","audio/v180.mp3","audio/v181.mp3","audio/v182.mp3","audio/v183.mp3","audio/v184.mp3","audio/v185.mp3","audio/v186.mp3","audio/v187.mp3","audio/v188.mp3","audio/v189.mp3","audio/v19.mp3","audio/v2.mp3","audio/v20.mp3","audio/v21.mp3","audio/v22.mp3","audio/v23.mp3","audio/v24.mp3","audio/v25.mp3","audio/v26.mp3","audio/v27.mp3","audio/v28.mp3","audio/v29.mp3","audio/v3.mp3","audio/v30.mp3","audio/v31.mp3","audio/v32.mp3","audio/v33.mp3","audio/v34.mp3","audio/v35.mp3","audio/v36.mp3","audio/v37.mp3","audio/v38.mp3","audio/v39.mp3","audio/v4.mp3","audio/v40.mp3","audio/v41.mp3","audio/v42.mp3","audio/v43.mp3","audio/v44.mp3","audio/v45.mp3","audio/v46.mp3","audio/v47.mp3","audio/v48.mp3","audio/v49.mp3","audio/v5.mp3","audio/v50.mp3","audio/v51.mp3","audio/v52.mp3","audio/v53.mp3","audio/v54.mp3","audio/v55.mp3","audio/v56.mp3","audio/v57.mp3","audio/v58.mp3","audio/v59.mp3","audio/v6.mp3","audio/v60.mp3","audio/v61.mp3","audio/v62.mp3","audio/v63.mp3","audio/v64.mp3","audio/v65.mp3","audio/v66.mp3","audio/v67.mp3","audio/v68.mp3","audio/v69.mp3","audio/v7.mp3","audio/v70.mp3","audio/v71.mp3","audio/v72.mp3","audio/v73.mp3","audio/v74.mp3","audio/v75.mp3","audio/v76.mp3","audio/v77.mp3","audio/v78.mp3","audio/v79.mp3","audio/v8.mp3","audio/v80.mp3","audio/v81.mp3","audio/v82.mp3","audio/v83.mp3","audio/v84.mp3","audio/v85.mp3","audio/v86.mp3","audio/v87.mp3","audio/v88.mp3","audio/v89.mp3","audio/v9.mp3","audio/v90.mp3","audio/v91.mp3","audio/v92.mp3","audio/v93.mp3","audio/v94.mp3","audio/v95.mp3","audio/v96.mp3","audio/v97.mp3","audio/v98.mp3","audio/v99.mp3"];
const DTZ_AUDIO_BYTES=32445262;
const dtzURL = path => new URL(path,DTZ_SCOPE).href;
const dtzScopeURL = new URL(DTZ_SCOPE);
const dtzPath = url => new URL(url).pathname;
const DTZ_SHELL_BY_PATH = new Map(DTZ_SHELL_PATHS.map(path=>[dtzPath(dtzURL(path)),dtzURL(path)]));
const DTZ_AUDIO_BY_PATH = new Map(DTZ_AUDIO_PATHS.map(path=>[dtzPath(dtzURL(path)),dtzURL(path)]));
let dtzDownloadBusy=false;
function dtzOK(response){return response&&response.ok&&response.status===200&&response.type!=='opaque';}
async function dtzFetchAndSave(cache,url){
  const res=await fetch(url,{cache:'reload',credentials:'same-origin'});
  if(!dtzOK(res))throw new Error('Datei nicht verfügbar: '+dtzPath(url));
  await cache.put(url,res);
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    // If any expected shell file is missing, keep the previous worker active
    // instead of activating a demonstrably incomplete release.
    try{
      const cache=await caches.open(DTZ_SHELL_CACHE);
      await Promise.all(DTZ_SHELL_PATHS.map(path=>dtzFetchAndSave(cache,dtzURL(path))));
    }catch(error){
      // A blocked Cache API (privacy mode/quota) should not prevent ordinary
      // site use. An older worker still uses network-first; new worker merely
      // reports incomplete offline status.
      console.warn('DTZ Lab offline shell incomplete',error);
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    try{
      const keys=await caches.keys();
      await Promise.all(keys.filter(k=>k.startsWith(DTZ_PREFIX)&&k!==DTZ_SHELL_CACHE&&k!==DTZ_AUDIO_CACHE).map(k=>caches.delete(k)));
    }catch(error){console.warn('DTZ Lab cache cleanup unavailable',error);}
    await self.clients.claim();
  })());
});
async function dtzCacheMatch(name,url){
  try{return await (await caches.open(name)).match(url);}catch(error){return undefined;}
}
async function dtzShellFetch(request,key,isNavigation){
  try{
    // Do not keep a successful-but-stale cached HTML/JS bundle indefinitely.
    const response=await fetch(request,{cache:'no-cache'});
    if(dtzOK(response)){
      try{const cache=await caches.open(DTZ_SHELL_CACHE);await cache.put(key,response.clone());}
      catch(error){/* Online loading must still work when cache writes fail. */}
    }
    return response;
  }catch(error){
    let cached=await dtzCacheMatch(DTZ_SHELL_CACHE,key);
    if(!cached&&isNavigation){cached=await dtzCacheMatch(DTZ_SHELL_CACHE,dtzURL('index.html'))||await dtzCacheMatch(DTZ_SHELL_CACHE,dtzURL('./'));}
    return cached||new Response(isNavigation?'DTZ Lab konnte nicht offline geöffnet werden. Öffne die App einmal online.':'Datei offline nicht gespeichert.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  }
}
function dtzAudioRangeValid(range){return /^bytes=(\d*)-(\d*)$/i.test(range);}
async function dtzAudioRange(response,range){
  if(!range)return response;
  if(!dtzAudioRangeValid(range))return new Response(null,{status:416});
  const match=range.match(/^bytes=(\d*)-(\d*)$/i);
  if(!match[1]&&!match[2])return new Response(null,{status:416});
  const bytes=await response.arrayBuffer();
  const length=bytes.byteLength;
  let start,end;
  if(!match[1]){const n=Number(match[2]);if(!Number.isSafeInteger(n)||n<=0)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});start=Math.max(0,length-n);end=length-1;}
  else{start=Number(match[1]);end=match[2]?Math.min(Number(match[2]),length-1):length-1;}
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=length||start<0||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
  const headers=new Headers({
    'Content-Type':response.headers.get('Content-Type')||'audio/mpeg',
    'Content-Length':String(end-start+1),
    'Content-Range':'bytes '+start+'-'+end+'/'+length,
    'Accept-Ranges':'bytes',
    'Cache-Control':'no-store'
  });
  return new Response(bytes.slice(start,end+1),{status:206,headers});
}
async function dtzAudioFetch(request,key){
  const cached=await dtzCacheMatch(DTZ_AUDIO_CACHE,key);
  if(cached){
    try{return await dtzAudioRange(cached,request.headers.get('range'));}
    catch(error){/* retry network if an individual cached file is unreadable. */}
  }
  // An individual online playback does not silently download the full pack.
  try{return await fetch(request);}
  catch(error){return new Response('Audio nicht offline gespeichert.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
}
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==dtzScopeURL.origin||!url.pathname.startsWith(dtzScopeURL.pathname))return;
  const audioKey=DTZ_AUDIO_BY_PATH.get(url.pathname);
  if(audioKey){event.respondWith(dtzAudioFetch(request,audioKey));return;}
  if(request.mode==='navigate'){
    event.respondWith(dtzShellFetch(request,dtzURL('index.html'),true));return;
  }
  const shellKey=DTZ_SHELL_BY_PATH.get(url.pathname);
  if(shellKey)event.respondWith(dtzShellFetch(request,shellKey,false));
});
async function dtzCountCache(cacheName,paths){
  try{
    const cache=await caches.open(cacheName);
    const keys=await cache.keys();
    const available=new Set(keys.map(k=>k.url));
    return paths.reduce((n,path)=>n+(available.has(dtzURL(path))?1:0),0);
  }catch(error){return 0;}
}
async function dtzStatus(error=''){
  const [shellDone,audioDone]=await Promise.all([dtzCountCache(DTZ_SHELL_CACHE,DTZ_SHELL_PATHS),dtzCountCache(DTZ_AUDIO_CACHE,DTZ_AUDIO_PATHS)]);
  return {type:'STATUS',shellDone,shellTotal:DTZ_SHELL_PATHS.length,shell:shellDone===DTZ_SHELL_PATHS.length,audioDone,audioTotal:DTZ_AUDIO_PATHS.length,audioBytes:DTZ_AUDIO_BYTES,busy:dtzDownloadBusy,error,version:DTZ_SHELL_VERSION+'-'+DTZ_AUDIO_VERSION};
}
function dtzSend(port,message){try{port?.postMessage(message)}catch(error){}}
async function dtzDownloadAudio(port){
  if(dtzDownloadBusy){dtzSend(port,await dtzStatus('Ein Audio-Download läuft bereits. Prüfe den Status später.'));return;}
  dtzDownloadBusy=true;
  let failures=0,done=0,firstError='';
  const total=DTZ_AUDIO_PATHS.length;
  let lastProgress=0;
  try{
    const cache=await caches.open(DTZ_AUDIO_CACHE),existing=new Set((await cache.keys()).map(x=>x.url));
    const pending=DTZ_AUDIO_PATHS.filter(path=>!existing.has(dtzURL(path)));
    done=total-pending.length;
    const shellDone=await dtzCountCache(DTZ_SHELL_CACHE,DTZ_SHELL_PATHS);
    function progress(force=false){
      const now=Date.now();
      if(force||now-lastProgress>=300||done===total){
        lastProgress=now;dtzSend(port,{type:'PROGRESS',shellDone,shellTotal:DTZ_SHELL_PATHS.length,shell:shellDone===DTZ_SHELL_PATHS.length,audioDone:done,audioTotal:total,audioBytes:DTZ_AUDIO_BYTES,busy:true,error:'',version:DTZ_SHELL_VERSION+'-'+DTZ_AUDIO_VERSION});
      }
    }
    progress(true);
    let cursor=0;
    async function worker(){
      while(cursor<pending.length){
        const path=pending[cursor++];
        try{await dtzFetchAndSave(cache,dtzURL(path));done++;}
        catch(error){failures++;if(!firstError)firstError=String(error?.message||error);if(failures>=12&&done===total-pending.length)break;}
        progress();
      }
    }
    await Promise.all(Array.from({length:Math.min(5,pending.length)},()=>worker()));
  }catch(error){firstError=String(error?.message||error);failures++;}
  finally{
    dtzDownloadBusy=false;
    const state=await dtzStatus((done<total||failures)?'Audio-Paket noch nicht vollständig. Bitte Verbindung und freien Speicher prüfen; bereits gespeicherte Dateien bleiben erhalten.':'');
    dtzSend(port,state);
    if(firstError)console.warn('DTZ Lab audio download partially completed',firstError);
  }
}
self.addEventListener('message',event=>{
  const port=event.ports?.[0],type=event.data?.type;
  if(!port)return;
  if(type==='GET_STATUS'){event.waitUntil(dtzStatus().then(s=>dtzSend(port,s)));return;}
  if(type==='CACHE_AUDIO'){event.waitUntil(dtzDownloadAudio(port));return;}
  if(type==='CLEAR_AUDIO'){
    event.waitUntil((async()=>{
      if(dtzDownloadBusy){dtzSend(port,await dtzStatus('Ein Download läuft noch.'));return;}
      try{await caches.delete(DTZ_AUDIO_CACHE);dtzSend(port,await dtzStatus());}
      catch(error){dtzSend(port,await dtzStatus('Audio konnte nicht gelöscht werden.'));}
    })());
  }
});
