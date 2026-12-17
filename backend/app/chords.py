from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/api", tags=["chords"])


class ChordDefinition(BaseModel):
    name: str
    quality: Literal["major", "minor"]
    frets: list[int]
    fingers: list[int]


class ChordLibrary(BaseModel):
    tuning: list[str]
    chords: list[ChordDefinition]


CHORD_LIBRARY = ChordLibrary(
    tuning=["E", "A", "D", "G", "B", "e"],
    chords=[
        ChordDefinition(name="C", quality="major", frets=[-1, 3, 2, 0, 1, 0], fingers=[0, 3, 2, 0, 1, 0]),
        ChordDefinition(name="D", quality="major", frets=[-1, -1, 0, 2, 3, 2], fingers=[0, 0, 0, 1, 3, 2]),
        ChordDefinition(name="E", quality="major", frets=[0, 2, 2, 1, 0, 0], fingers=[0, 2, 3, 1, 0, 0]),
        ChordDefinition(name="F", quality="major", frets=[1, 3, 3, 2, 1, 1], fingers=[1, 3, 4, 2, 1, 1]),
        ChordDefinition(name="G", quality="major", frets=[3, 2, 0, 0, 0, 3], fingers=[3, 2, 0, 0, 0, 4]),
        ChordDefinition(name="A", quality="major", frets=[-1, 0, 2, 2, 2, 0], fingers=[0, 0, 1, 2, 3, 0]),
        ChordDefinition(name="B", quality="major", frets=[-1, 2, 4, 4, 4, 2], fingers=[0, 1, 3, 3, 3, 1]),
        ChordDefinition(name="Cm", quality="minor", frets=[-1, 3, 5, 5, 4, 3], fingers=[0, 1, 3, 4, 2, 1]),
        ChordDefinition(name="Dm", quality="minor", frets=[-1, -1, 0, 2, 3, 1], fingers=[0, 0, 0, 2, 3, 1]),
        ChordDefinition(name="Em", quality="minor", frets=[0, 2, 2, 0, 0, 0], fingers=[0, 2, 3, 0, 0, 0]),
        ChordDefinition(name="Fm", quality="minor", frets=[1, 3, 3, 1, 1, 1], fingers=[1, 3, 4, 1, 1, 1]),
        ChordDefinition(name="Gm", quality="minor", frets=[3, 5, 5, 3, 3, 3], fingers=[1, 3, 4, 1, 1, 1]),
        ChordDefinition(name="Am", quality="minor", frets=[-1, 0, 2, 2, 1, 0], fingers=[0, 0, 2, 3, 1, 0]),
        ChordDefinition(name="Bm", quality="minor", frets=[-1, 2, 4, 4, 3, 2], fingers=[0, 1, 3, 4, 2, 1]),
    ],
)


@router.get("/chords", response_model=ChordLibrary)
def read_chord_library() -> ChordLibrary:
    return CHORD_LIBRARY
