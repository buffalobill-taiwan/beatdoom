// The code gives the color and word lengths, including punctuation in each word.
// The first SHA-256 hash identifies the answer in saved progress.
const answers = [
  {
    code: 'U8_6',
    hashes: [
      'a57712a775b5a07187ee39381f4b349acbdd4d6b6fc9e9e9ab2e9483075c8f14',
      '9952eb70942e2e5b4b0acccc0ee603d37f3a280d21395242975af0578e3815ff',
      '858886c01ac6d5f14ec60118eef77ab72a4714851a7fe88efa1ef63699047fa2',
    ],
  },
  {
    code: 'U5_7_2_9',
    hashes: [
      '29f290277a95a7bfff52dd2018a0d8bc2effbaf686292bc7033b1e46b2c530ff',
      '996b8e3f7583627f6a77fbf18d0f92fc3a6da139e090b3f5c1fa78eb94fcb475',
      '4c5d60ad545c73db0833d4c895031a0c514f0e15ead4a1682f302c2ad729b943',
    ],
  },
  {
    code: 'U3_9_4_7',
    hashes: [
      'c950d107eb6bc045e4ddf57661874af963bba9f3088612d16a366708e7e2622b',
      '9b5d78ddae7bdbbb7afd32e9aa4d959393649f2e98cb8ceb3b220bb840bdeaea',
      '5145733ea4dd9cd2369f1055b0f62c2c9fd6bf27ad939123e8bb7dde2e29afd6',
    ],
  },
  {
    code: 'R8_5_2_8',
    hashes: [
      'd9546157116cbb063aa8b363d227392617cb944d70d1960d4c6c11b666623d0b',
      '64dac2774ee2312f0f37cdd28438466ca78c969709a629b53cdf99d32345a9e9',
      '950085b7947dab433675baf4f23a9acf63564e6bde567cac5bf7deefd5584189',
    ],
  },
  {
    code: 'R7_6',
    hashes: [
      'e87cbf71e6e61240871f1a99c6ee50c66d8b8ec76af48791ff2f4f24d07d77fd',
      'de1571531e2613dffbabc926618ddbf9932eff44883f5264978b8a030a8153a2',
      '6d93b7cf5bf51f30cbb08ab1a49cd4910432d80560e8d796ab903b7264003975',
      'fbe414d2117cd855bd8960ca3db3a54c08aeeabcbca523286e08185661b4783a',
    ],
  },
  {
    code: 'R8_3_13',
    hashes: [
      'c3e722419bacbe27bd61a1a85e08f542706069beb063909bf205bf0617c6fc7e',
      'a40a694d4551952c254e7df3942034a283a7126663ce84efc0944c25e5d262fd',
      'c9422067e75207871f6c349ab5a64b306b115b9a32fe6fdf9531c7b3f44a53d1',
    ],
  },
  {
    code: 'W8_5_6',
    hashes: [
      '8fd2b87f798f60bbce841b8373b1ce632f6c4f8bf249d1bb6b4ab4b351fce6ce',
      '5ed3d74d9500955b072e0e275ad5f05723eb73051a54aaed29fc08fa602e2ed9',
      '2d810132f0dcfc2c95cfacbe7c78f3f7006a94a9731d56f58de238402c20f7f0',
    ],
  },
  {
    code: 'R12',
    hashes: [
      '937965169faf042f464c98ed2726ae982ef1645d55d86c45e358f617ffd68c8a',
      '22363e36756d392ba8f99fbc29824770bf8ca3af2a90262ea94f14c61f2417cd',
      'bb95390ad3a8e205dae8e6d1ec49bad68a64739a68fdd891ee8008809522a1f7',
    ],
  },
  {
    code: 'B7_10_5',
    hashes: [
      '17438ffd4790e5494ef32a1ac7af38e30dba3594d66730c801a583d0e519c07b',
      '37c9bf67171054fd8af9d29e73e6f0bae416b8675ea314a44492f6714abac331',
      '25c73e0614040e261f7a77531a96e61ea7abdec7bea41641da753da47489e62e',
    ],
  },
  {
    code: 'U6_7',
    hashes: [
      '21867b459ac563733ffd94e911959584c5262e661464576fc89944d81c531604',
      'b268945608517e02c0db16e365dfc2044928a2c379063277d655a82b33e33975',
      '756409201f6e287f06c248dc0034bf861282a1197f881e4633d3f0f526b3ad38',
    ],
  },
  {
    code: 'U7_6_6',
    hashes: [
      'aaf61e6941155a53869af343605d6ce7f6e435479d687bf9674865d0f27133e4',
      '031fb1d301ba44ada66cf9472bdbbd3ad3e7300a2441fc95a3dadad1fe5f956b',
      'fa1eaf88b551348d4eded2e367ad03add881eaec30cbfd46d0cf030ca36dd588',
    ],
  },
  {
    code: 'W6_12',
    hashes: [
      '71116ec0f9dabf02cf277eca7808eb1d371a1d753b1858e9f2698e8ee7671a4a',
      'ea1537b2ed7220e0b8f46019fa1d2cc53253312192501047ea74f4f406079ed5',
      'f66557d785a35478a0844bbfd21b44f939853c6a947e9245bcfdaac40e204c34',
    ],
  },
  {
    code: 'B8_10',
    hashes: [
      'bee815ebebac3ff355fe8e7a22c0fe991839b88265ad2581cd647d2b81bb74d2',
      '51377006ca637bbc6c1684be95eecaea33b6397b1fe5a25bc022a453daf3020d',
    ],
  },
];
