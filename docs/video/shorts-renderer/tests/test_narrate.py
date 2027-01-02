"""How the narration says numbers and listed words. Run from the repo root:
    python3 -m unittest docs/video/shorts-renderer/tests/test_narrate.py
Needs nothing installed (Kokoro itself is not loaded)."""
import json
import os
import sys
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'tools'))
import narrate  # noqa: E402


class Spoken(unittest.TestCase):
    def test_years(self):
        for text, say in [('In 1964, Australian', 'In nineteen sixty-four, Australian'), ('in 1901 by', 'in nineteen oh one by'),
                          ('in 1900', 'in nineteen hundred'), ('In 2002, researchers', 'In two thousand two, researchers'),
                          ('in 2015,', 'in twenty fifteen,'), ('Since the 1830s,', 'Since the eighteen thirties,'),
                          ('the mid-1500s', 'the mid-fifteen hundreds'), ('On 16 October 1834, two', 'On 16 October eighteen thirty-four, two'),
                          ('April 18, 1916.', 'April 18, nineteen sixteen.'), ('In 1792,', 'In seventeen ninety-two,')]:
            self.assertEqual(narrate.spoken(text), say)

    def test_other_numbers_are_left_to_the_reader(self):
        for text in ['1,000 coins', '24,000 punched cards', '2,000-year-old', '0.2 millimeters', '11.25 degrees', '97% of', '128 C.E.']:
            self.assertEqual(narrate.spoken(text), text)

    def test_ranges_ratios_fractions_degrees(self):
        self.assertEqual(narrate.spoken('loses 60–80% of'), 'loses 60 to 80% of')
        self.assertEqual(narrate.spoken('dates the work 1884–86'), 'dates the work eighteen eighty-four to 86')
        self.assertEqual(narrate.spoken('a 1:20 taper'), 'a 1 to 20 taper')
        self.assertEqual(narrate.spoken('in 1/299,792,458 of a second'),
                         'in one two hundred ninety-nine million seven hundred ninety-two thousand four hundred fifty-eighth of a second')
        self.assertEqual(narrate.spoken('54,000°F (30,000°C)'), '54,000 degrees Fahrenheit (30,000 degrees Celsius)')

    def test_listed_words(self):
        pat, low = narrate.load_words(os.path.join(HERE, '..', 'tools', 'pronounce.json'))
        found = [(m.group(1), m.group(2)) for m in pat.finditer('Petrichor, geosmin’s smell; Fresnel’s lens at La Grande Jatte. Fresnels? seta setae')]
        self.assertEqual(found, [('Petrichor', None), ('geosmin', '’s'), ('Fresnel', '’s'), ('La Grande Jatte', None), ('seta', None), ('setae', None)])
        self.assertEqual(low['petrichor'], 'pˈɛtɹɪkɔːɹ')
        with open(os.path.join(HERE, '..', 'tools', 'pronounce.json'), encoding='utf-8') as f:
            self.assertTrue(all(v.strip() for v in json.load(f)['words'].values()))


if __name__ == '__main__':
    unittest.main()
