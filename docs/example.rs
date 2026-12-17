// Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
// Cargo: wbs-inserts = { git = "https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core" }, serde_json = "1"
use serde_json::json;

fn main() {
    let mut plate = wbs_inserts::Insert::new("REMT").expect("the M465P").dsp;
    plate.set(json!({"length": 0, "mix": 40}).as_object().unwrap()).unwrap(); // SHORT, MIX 40 %
    let (mut left, mut right) = (vec![0.5_f32; 480], vec![0.5_f32; 480]);
    plate.process(48_000, &mut [&mut left, &mut right]); // in place, one slice for each channel
    println!("{}", plate.meters()); // the DAMPING needle, the lamps, the level of the tail
}
